export interface Cidade {
  main: {
    temp: number;
    tempMax: number;
    tempMin: number;
    icon: string;
  };
  name: string;
  weather: {
    icon: string;
  }[];

}
