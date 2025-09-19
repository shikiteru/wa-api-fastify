export {};

interface Instances<T> {
  [key: string]: T;
}

declare global {
  var instances: Instances;
}
