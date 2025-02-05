export type Category = {
  id: string;
  attributes: {
    name: string;
    code: string;
    description: string;
  };
};

export type Categories = {
  data: Category[];
};

export type Product = {
  id: string;
  name: string;
  imagePath: string;
  attributes: {
    productId: string;
    denormalizedDefaultName: string;
  };
  prices: {
    defaultPrice: string;
    specialPrice: string;
    msrpPrice: string;
  };
  relationships: {
    names: {
      data: {
        id: string;
      }[];
    };
    image: {
      data: {
        id: string;
      };
    };
  };
};

export type TicketCategory = {
  attributes: {
    name: string;
  };
  id: string;
};
