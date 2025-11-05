export interface MenuItem {
  id: number;
  title: string;
  url: string;
  icon: string;
}

export interface MenuSection {
  id: number;
  title: string;
  listItems: MenuItem[];
}

export interface TopDealUser {
  id: number;
  img: string;
  username: string;
  email: string;
  amount: string;
}

export interface ChartData {
  name: string;
  [key: string]: string | number;
}

export interface ChartBox {
  color: string;
  icon: string;
  title: string;
  number: string;
  dataKey: string;
  percentage: number;
  chartData: ChartData[];
}

export interface SingleUser {
  id: number;
  title: string;
  img: string;
  info: {
    username: string;
    fullname: string;
    email: string;
    phone: string;
    status: string;
  };
  chart: {
    dataKeys: { name: string; color: string }[];
    data: ChartData[];
  };
  activities: {
    text: string;
    time: string;
  }[];
}

export interface SingleProduct {
  id: number;
  title: string;
  img: string;
  info: {
    productId: string;
    color: string;
    price: string;
    producer: string;
    export: string;
  };
  chart: {
    dataKeys: { name: string; color: string }[];
    data: ChartData[];
  };
  activities: {
    text: string;
    time: string;
  }[];
}