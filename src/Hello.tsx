type HelloProps = {
  name: string;
};

export function Hello({ name }: HelloProps) {
  return <p>👋 Hallo {name}  aus einer eigenen Komponente!</p>;
}