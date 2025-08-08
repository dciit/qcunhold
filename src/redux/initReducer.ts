

const initialState: any = {
  login: false,
  emp: "",
  rev: 0,
  privilege: [],
  menuActive: "ukeharai",
};

const IndexReducer = (state =  initialState, action: any) => {
  switch (action.type) {
    case "TEST":
      return {
        ...state,
      };
    default:
      return state;
  }
};
export default IndexReducer;
