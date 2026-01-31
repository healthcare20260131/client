export type ConnectionStatus =
  | "idle"
  | "connecting"
  | "waiting"
  | "connected"
  | "disconnected"
  | "error";

export interface AutoMatchResponse {
  success: boolean;
  roomId: string;
  isCreator: boolean;
}

export interface SignalingMessage {
  roomId: string;
  sdp?: RTCSessionDescriptionInit;
  candidate?: RTCIceCandidateInit;
}

export interface UserJoinedEvent {
  odId: string;
  email: string;
  socketId: string;
}

export interface UseWebRTCReturn {
  status: ConnectionStatus;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  error: string | null;
  roomId: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  toggleAudio: () => void;
  toggleVideo: () => void;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
}
