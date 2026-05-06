// export async function handleMessage(state: ChatState, input: string): Promise<void> {
//   if (input.startsWith("code:")) {
//     await streamCodeSnippet(state, input);
//   } else if (input.startsWith("haiku:")) {
//     await streamHaiku(state, input);
//   } else if (input === "/print") {
//     printHistory(state);
//   } else if (input === "/context") {
//     printContext(state);
//   } else if (input === "/clear") {
//     clearContext(state);
//   } else if (input === "/retry") {
//     const lastMsg = retryLast(state);
//     if (lastMsg) {
//       console.log(`[Retrying: '${lastMsg}']`);
//       await handleMessage(state, lastMsg);
//     } else {
//       console.log("Nothing to retry");
//     }
//   } else {
//     await streamNormalResponse(state, input);
//   }
// }
