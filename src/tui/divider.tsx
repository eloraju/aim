export const Divider = (props: { width: number }) => (
  <text fg={"#444"} bg={"#111"}>
    {"▄".repeat(props.width)}
  </text>
);
