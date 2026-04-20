export function greet(name?: string) {
  if (name) {
    return `hello ${name}`;
  }
  return "hello";
}