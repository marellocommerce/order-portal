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
  sku: string;
  name: string;
  image: {
    media_url: string;
  };
  defaultAttributes: [
    {
      name: string;
      value: string;
    }
  ];
  attributes: [
    {
      name: string;
      value: string;
    }
  ];
  prices: {
    default: string;
    special: string;
    special_from: {
      date: Date;
    };
    special_to: {
      date: Date;
    };
    msrp: string;
  };
  suppliers: Supplier[];
  balancedInventory: {
    productId: string;
    quantity: number;
  };
  inventoryData: InventoryData;
  relationships: any;
  variantFieldValues: any;
  variantAttributes: [
    {
      name: string;
      value: string;
    }
  ];
  variantData: {
    variantCode: string;
    variantName: string;
    variantImage: {
      media_url: string;
    };
    variants: [
      {
        name: string;
        sku: string;
        prices: {
          default: string;
          special: string;
          msrp: string;
        };
        attributes: [
          {
            name: string;
            value: string;
          }
        ];
        inventoryData: InventoryData;
      }
    ];
  };
};

export type FormState = {
  success: boolean;
  message: string;
};

export type InventoryData = {
  qty: number;
  productUnit: string;
  backorderAllowed: boolean;
  canPreOrder: boolean;
  onDemandAllowed: boolean;
  preOrderDateTime: {
    date: string;
    time: string;
  };
  promises: [
    {
      type: string;
      code: string;
      label: string;
      minDays: number;
      maxDays: number;
    }
  ];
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

export type BarcodeScanProduct = {
  id: string;
  barcode: string;
  name: string;
  quantity: number;
};

export type ProductToAdd = {
  id: string;
  quantity: number;
};

export type CartItemSuccess = {
  error: false;
  productId: string | undefined;
  productQuantity: number;
  status: number;
};

export type CartItemError = {
  error: true;
  productQuantity: number;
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
  totalItems: number;
  totalQuantity: number;
};

export type CartItem = {
  type: string;
  id: string;
  attributes: {
    productName: string;
    productSku: string;
    quantity: number;
    price: string;
  };
  relationships: {
    product: {
      data: {
        id: string;
        attributes: {
          name: string;
          imagePath: string;
          prices: {
            default: number | string;
            special: string;
            msrp: string;
          };
          variantFieldValues: Variant[];
        };
      };
    };
  };
  productData: Product;
};

export type Variant = {
  id: string;
  attributes: {
    denormalizedDefaultName: string;
  };
};

export type Menu = {
  id: string;
  items: MenuItem[];
  menuCode: string;
  menuName: string;
};

export type MenuItem = {
  id: string;
  menu: string;
  key: string;
  parent: string | null;
  title: string;
  category: {
    id: string | null;
    companies: [] | null;
    totalProducts: number;
  };
  icon: string | null;
  uri: string | null;
  priority: number;
  children?: MenuItem[];
};

export type PageKey = 'about_us' | 'customer_service' | 'privacy_policy' | 'general_conditions';
