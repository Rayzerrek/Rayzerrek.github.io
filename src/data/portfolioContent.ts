export interface Project {
  name: string;
  type: string;
  description: string;
  detail: string;
}

export interface Achievement {
  title: string;
  text: string;
}

export const projects: ReadonlyArray<Project> = [
  {
    name: "Lorem Ipsum",
    type: "Dolor sit",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.",
    detail:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna.",
  },
  {
    name: "Consectetur Elit",
    type: "Amet lorem",
    description:
      "Sed posuere consectetur est at lobortis. Donec ullamcorper nulla non metus auctor fringilla.",
    detail:
      "Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus mollis interdum.",
  },
  {
    name: "Magna Porta",
    type: "Egestas",
    description:
      "Aenean lacinia bibendum nulla sed consectetur. Etiam porta sem malesuada magna mollis.",
    detail:
      "Nullam id dolor id nibh ultricies vehicula ut id elit. Vestibulum id ligula porta felis.",
  },
];

export const principles: ReadonlyArray<string> = [
  "Lorem ipsum",
  "Dolor sit amet",
  "Consectetur elit",
  "Integer posuere",
];

export const stack: ReadonlyArray<string> = [
  "Lorem",
  "Ipsum",
  "Dolor",
  "Amet",
  "Elit",
  "Porta",
  "Magna",
  "Nulla",
];

export const achievements: ReadonlyArray<Achievement> = [
  {
    title: "Lorem Ipsum",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed odio dui.",
  },
  {
    title: "Dolor Sit",
    text: "Cras justo odio, dapibus ac facilisis in, egestas eget quam. Integer posuere erat.",
  },
  {
    title: "Amet Elit",
    text: "Maecenas sed diam eget risus varius blandit sit amet non magna.",
  },
];
