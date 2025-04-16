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
  suppliers: Supplier[];
  balancedInventory: {
    productId: string;
    quantity: number;
  };
  inventoryItem: InventoryItem;
  relationships: any;
  variantFieldValues: any;
};

export type FormState = {
  success: boolean;
  message: string;
};

export type InventoryItem = {
  productId: string;
  attributes: {
    backOrdersDatetime: Date;
    backorderAllowed: boolean;
    canPreorder: boolean;
    desiredInventory: number;
    enableBatchInventory: boolean;
    maxQtyToBackorder: number;
    maxQtyToPreorder: number;
    orderOnDemandAllowed: boolean;
    preOrdersDatetime: Date;
    purchaseInventory: number;
  };
  onHandPromise: {
    id: string;
    attributes: {
      code: string;
      denormalizedDefaultLabel: string;
    };
  };
  dropShipPromise: {
    id: string;
    attributes: {
      code: string;
      denormalizedDefaultLabel: string;
    };
  };
  backOrderPromise: {
    id: string;
    attributes: {
      code: string;
      denormalizedDefaultLabel: string;
    };
  };
  preOrderPromise: {
    id: string;
    attributes: {
      code: string;
      denormalizedDefaultLabel: string;
    };
  };
  orderOnDemandPromise: {
    id: string;
    attributes: {
      code: string;
      denormalizedDefaultLabel: string;
    };
  };
  productUnit: {
    id: string;
    attributes: {
      name: string;
      priority: number;
    };
  };
};

export type Supplier = {
  id: string;
  attributes: {
    quantityOfUnit: number;
    priority: number;
    cost: number;
    canDropship: boolean;
  };
};

export type BalancedInventory = {
  productId: string;
  quantity: number;
};

export type ProductToAdd = {
  id: string;
  quantity: number;
};

export type CartItemSuccess = {
  error: false;
  productId: string | undefined;
  status: number;
};

export type CartItemError = {
  error: true;
  productId: string | undefined;
  status: number;
};

export type CartItemResponse = {
  cartItems: CartItemSuccess[];
  errors: CartItemError[];
};

export type TicketCategory = {
  attributes: {
    name: string;
  };
  id: string;
};

export type Cart = {
  id: string;
  label: string;
  current: boolean;
};

export type CartItem = {
  type: string;
  id: string;
  attributes: {
    productName: string;
    productSku: string;
    quantity: number;
  };
  relationships: {
    product: {
      data: {
        id: string;
        attributes: {
          name: string;
          imagePath: string;
          prices: {
            defaultPrice: number | string;
            specialPrice: string;
            msrpPrice: string;
          };
          variantFieldValues: Variant[];
        };
      };
    };
  };
  productData: {
    imagePath: string;
    prices: {
      defaultPrice: number;
      specialPrice: string;
      msrpPrice: string;
    };
    inventoryItem: InventoryItem;
  };
};

export type Variant = {
  id: string;
  attributes: {
    denormalizedDefaultName: string;
  };
};

export type Menu = {
  title: string;
  path: string;
};
