export interface MenuItem {
  name: string;
  size?: string;
  price: string;
  details: string;
  image: string;
}

export interface Category {
  title: string;
  image: string;
  menuCode: MenuItem[];
}