import { useState, useRef, useCallback, useEffect } from "react";
import { SignalingService } from "../services/signaling.service";
import {
  ConnectionStatus,
  AutoMatchResponse,
  SignalingMessage,
  UseWebRTCReturn,
} from "../types/webrtc";

const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

export function useWebRTC(): UseWebRTCReturn {
  const [status, setStatus] = useState<ConnectionStatus>("idle");
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);

  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const roomIdRef = useRef<string | null>(null);

  const getLocalStream = useCallback(async (): Promise<MediaStream> => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        facingMode: "user",
      },
      audio: true,
    });
    localStreamRef.current = stream;
    setLocalStream(stream);
    return stream;
  }, []);

  const createPeerConnection = useCallback(
    (stream: MediaStream, currentRoomId: string): RTCPeerConnection => {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

      stream.getTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });

      pc.ontrack = (event) => {
        setRemoteStream(event.streams[0]);
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          const socket = SignalingService.getSocket();
          socket?.emit("ice-candidate", {
            roomId: currentRoomId,
            candidate: event.candidate.toJSON(),
          });
        }
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "connected") {
          setStatus("connected");
        } else if (
          pc.connectionState === "disconnected" ||
          pc.connectionState === "failed"
        ) {
          setStatus("disconnected");
        }
      };

      peerConnectionRef.current = pc;
      return pc;
    },
    []
  );

  const setupCallerFlow = useCallback(
    (currentRoomId: string, stream: MediaStream) => {
      const socket = SignalingService.getSocket();
      if (!socket) return;

      socket.on("user-joined", async () => {
        const pc =
          peerConnectionRef.current ||
          createPeerConnection(stream, currentRoomId);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit("offer", { roomId: currentRoomId, sdp: offer });
      });

      socket.on("answer", async (data: SignalingMessage) => {
        const pc = peerConnectionRef.current;
        if (pc && data.sdp) {
          await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        }
      });
    },
    [createPeerConnection]
  );

  const setupCalleeFlow = useCallback(
    (currentRoomId: string, stream: MediaStream) => {
      const socket = SignalingService.getSocket();
      if (!socket) return;

      socket.on("offer", async (data: SignalingMessage) => {
        if (!data.sdp) return;

        const pc =
          peerConnectionRef.current ||
          createPeerConnection(stream, currentRoomId);
        await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit("answer", { roomId: currentRoomId, sdp: answer });
      });
    },
    [createPeerConnection]
  );

  const setupIceExchange = useCallback((currentRoomId: string) => {
    const socket = SignalingService.getSocket();
    if (!socket) return;

    socket.on("ice-candidate", async (data: SignalingMessage) => {
      const pc = peerConnectionRef.current;
      if (pc && data.candidate) {
        await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
      }
    });
  }, []);

  const connect = useCallback(async () => {
    try {
      setStatus("connecting");
      setError(null);

      const socket = await SignalingService.connect();
      const stream = await getLocalStream();

      socket.emit("auto-match", {}, (response: AutoMatchResponse) => {
        if (!response.success) {
          setError("매칭에 실패했습니다");
          setStatus("error");
          return;
        }

        const { roomId: matchedRoomId, isCreator } = response;
        roomIdRef.current = matchedRoomId;
        setRoomId(matchedRoomId);

        createPeerConnection(stream, matchedRoomId);
        setupIceExchange(matchedRoomId);

        if (isCreator) {
          setStatus("waiting");
          setupCallerFlow(matchedRoomId, stream);
        } else {
          setStatus("connecting");
          setupCalleeFlow(matchedRoomId, stream);
        }
      });

      socket.on("user-left", () => {
        setStatus("disconnected");
        setRemoteStream(null);
      });

      socket.on("error", (data: { message: string }) => {
        setError(data.message);
        setStatus("error");
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "연결 중 오류가 발생했습니다"
      );
      setStatus("error");
    }
  }, [
    getLocalStream,
    createPeerConnection,
    setupCallerFlow,
    setupCalleeFlow,
    setupIceExchange,
  ]);

  const disconnect = useCallback(() => {
    console.log("[disconnect] 호출됨");
    console.log("[disconnect] localStreamRef.current:", localStreamRef.current);

    if (peerConnectionRef.current) {
      console.log("[disconnect] PeerConnection 닫기");
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    if (localStreamRef.current) {
      const tracks = localStreamRef.current.getTracks();
      console.log("[disconnect] 트랙 개수:", tracks.length);
      tracks.forEach((track) => {
        console.log(`[disconnect] 트랙 정지: ${track.kind}, readyState: ${track.readyState}`);
        track.stop();
        console.log(`[disconnect] 트랙 정지 후: ${track.kind}, readyState: ${track.readyState}`);
      });
      localStreamRef.current = null;
      setLocalStream(null);
    } else {
      console.log("[disconnect] localStreamRef.current가 null임!");
    }

    if (roomIdRef.current) {
      const socket = SignalingService.getSocket();
      socket?.emit("leave-room", { roomId: roomIdRef.current });
      roomIdRef.current = null;
    }

    SignalingService.disconnect();

    setRemoteStream(null);
    setStatus("idle");
    setRoomId(null);
    setError(null);
  }, []);

  const toggleAudio = useCallback(() => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
      }
    }
  }, []);

  const toggleVideo = useCallback(() => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      // cleanup: ref를 직접 사용하여 스트림 정리
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
        peerConnectionRef.current = null;
      }
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
      }
      if (roomIdRef.current) {
        const socket = SignalingService.getSocket();
        socket?.emit("leave-room", { roomId: roomIdRef.current });
        roomIdRef.current = null;
      }
      SignalingService.disconnect();
    };
  }, []);

  return {
    status,
    localStream,
    remoteStream,
    error,
    roomId,
    connect,
    disconnect,
    toggleAudio,
    toggleVideo,
    isAudioEnabled,
    isVideoEnabled,
  };
}
