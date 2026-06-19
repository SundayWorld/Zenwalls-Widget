declare module "@react-native-community/netinfo" {
  export interface NetInfoState {
    type: string;
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
    details: Record<string, unknown> | null;
  }

  export type NetInfoChangeHandler = (state: NetInfoState) => void;
  export type NetInfoSubscription = () => void;

  export function addEventListener(listener: NetInfoChangeHandler): NetInfoSubscription;
  export function fetch(): Promise<NetInfoState>;
}
