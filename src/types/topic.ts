export type Category = {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
};

export type Topic = {
  id: string;
  title: string;
  category: string;
  hook: string;
  query: string;
};

export type ResourceLink = {
  title: string;
  url: string;
  description: string;
};