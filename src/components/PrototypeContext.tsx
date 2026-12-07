import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";

export type Screen =
  | "end"
  | "inspection"
  | "damage"
  | "camera"
  | "preview"
  | "summary"
  | "success"
  | "severe"
  | "disabled"
  | "bluetoothFailure"
  | "certificate"
  | "syncDone"
  | "protocol";

type State = {
  screen: Screen;
  history: Screen[];
  online: boolean;
  bluetoothFailure: boolean;
  badLight: boolean;
  view: string;
  zone: string;
  damageType: string;
  severity: "small" | "severe";
  description: string;
  photos: number;
  error: string;
  toast: string;
  leaveDialog: boolean;
};

type Action =
  | { type: "NAVIGATE"; screen: Screen }
  | { type: "BACK" }
  | { type: "SET"; key: keyof State; value: State[keyof State] }
  | { type: "START"; scenario: 1 | 2 }
  | { type: "RESET_REPORT" };

const initialState: State = {
  screen: "end",
  history: [],
  online: true,
  bluetoothFailure: false,
  badLight: false,
  view: "Zhora",
  zone: "",
  damageType: "",
  severity: "small",
  description: "",
  photos: 0,
  error: "",
  toast: "",
  leaveDialog: false,
};

function reducer(state: State, action: Action): State {
  if (action.type === "NAVIGATE") {
    return {
      ...state,
      screen: action.screen,
      history: [...state.history, state.screen],
      error: "",
      toast: "",
    };
  }
  if (action.type === "BACK") {
    const previous = state.history.at(-1) ?? "end";
    return { ...state, screen: previous, history: state.history.slice(0, -1), error: "" };
  }
  if (action.type === "SET") return { ...state, [action.key]: action.value };
  if (action.type === "START") {
    return {
      ...initialState,
      online: action.scenario === 1,
      toast: action.scenario === 1 ? "Spustený hlavný scenár" : "Spustený offline scenár",
    };
  }
  if (action.type === "RESET_REPORT") {
    return {
      ...state,
      zone: "",
      damageType: "",
      description: "",
      photos: 0,
      severity: "small",
      leaveDialog: false,
    };
  }
  return state;
}

const PrototypeContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null);

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <PrototypeContext.Provider value={{ state, dispatch }}>{children}</PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const context = useContext(PrototypeContext);
  if (!context) throw new Error("usePrototype musí byť použitý v PrototypeProvider");
  return context;
}
