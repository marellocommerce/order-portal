'use client';

import { FormEvent, useRef, useState, useEffect, Fragment } from 'react';
import toast from 'react-hot-toast';
import { addToCart, getBarcodeProductExists } from 'lib/marello';
import {
  BarcodeScanProduct,
  CartItemError,
  CartItemSuccess,
  ProductToAdd
} from 'lib/marello/types';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
import {
  XIcon,
  Trash2Icon,
  ScanBarcodeIcon,
  ShoppingCartIcon,
  ChevronLeftIcon
} from 'lucide-react';
import clsx from 'clsx';
import { Dialog, Transition } from '@headlessui/react';
import { QuantityStepper } from 'components/product/quantity-stepper';
import LoadingDots from 'components/loading-dots';
import { useHasCamera } from './hooks/useHasCamera';
import { AddToCart } from 'components/cart/add-to-cart';
import { useIntl } from 'react-intl';

export default function ProductScan() {
  const formRef = useRef<HTMLFormElement>(null);
  const hasCamera = useHasCamera();
  const intl = useIntl();

  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [showProductList, setShowProductList] = useState(false);
  const [scannedProducts, setScannedProducts] = useState<BarcodeScanProduct[]>([]);
  const [scanningPaused, setScanningPaused] = useState(false);
  const [scannedProductId, setScannedProductId] = useState<string | null>(null);
  const [scanProductError, setScanProductError] = useState<boolean>(false);
  const [isSearchingProduct, setIsSearchingProduct] = useState(false);

  const openScanner = () => {
    setScannerOpen(true);
  };
  const closeScanner = () => {
    setScannerOpen(false);
  };
  const openProductList = () => {
    setShowProductList(true);
  };
  const closeProductList = () => {
    setShowProductList(false);
  };

  function startCamera() {
    const html5QrCode = new Html5Qrcode('reader');
    html5QrCodeRef.current = html5QrCode;

    html5QrCode
      .start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: 250 },
        (decodedText, decodedResult) => {
          const productId = decodedText;
          html5QrCode.pause(true);
          setScanningPaused(true);
          setIsSearchingProduct(true);
          const getBarcodeProductExistsPromise = getBarcodeProductExists(productId);

          getBarcodeProductExistsPromise
            .then((res) => {
              setIsSearchingProduct(false);
              if (res) {
                setScannedProductId(productId);
                handleScanProduct(productId, res);
              } else {
                setScannedProductId(productId);
                setScanProductError(true);
              }
            })
            .catch((err) => {
              console.error('Error fetching product:', err);
              toast.error(
                intl.formatMessage(
                  {
                    id: 'quickOrder.error.fetch',
                    defaultMessage: 'Error fetching product.'
                  },
                  { barcode: productId }
                )
              );
            });
        },
        (errorMessage) => {
          // handle scan error if needed
        }
      )
      .catch((err) => {
        console.error('Failed to start QR scanner:', err);
      });
  }

  useEffect(() => {
    if (scannerOpen) {
      const interval = setInterval(() => {
        const reader = document.getElementById('reader');
        if (reader) {
          clearInterval(interval);
          startCamera();
        }
      }, 100);
      return () => clearInterval(interval);
    } else {
      // Cleanup if modal is closed
      if (html5QrCodeRef.current?.getState() === Html5QrcodeScannerState.SCANNING) {
        html5QrCodeRef.current.stop().catch(console.error);
      }
      html5QrCodeRef.current = null;
    }
  }, [scannerOpen]);

  function handleScanProduct(barcode: string, product: any) {
    setScannedProducts((prev) => {
      const existingProduct = prev.find((product) => product.barcode === barcode);

      if (existingProduct) {
        return prev.map((product) =>
          product.barcode === barcode ? { ...product, quantity: product.quantity + 1 } : product
        );
      } else {
        return [...prev, { ...product, barcode, quantity: 1 }];
      }
    });
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);
    if (value === 0) return;

    setScannedProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: value } : item))
    );
  };

  const handleRemoveScannedProduct = (id: string) => {
    setScannedProducts((prev) => prev.filter((product) => product.id !== id));
  };

  function handleResumeScan() {
    if (html5QrCodeRef.current && scanningPaused) {
      html5QrCodeRef.current.resume();
      setScanningPaused(false);
      setScanProductError(false);
      setScannedProductId(null);
    }
  }

  const formatToProductToAdd = (products: BarcodeScanProduct[]): ProductToAdd[] => {
    return products.map((product) => ({
      id: product.id,
      quantity: product.quantity
    }));
  };

  if (!hasCamera) {
    return null;
  }

  return (
    <>
      <div className="mt-4 flex justify-end md:hidden">
        <button
          className="btn h-12 gap-x-2 bg-green-500 text-white"
          type="button"
          onClick={openScanner}
        >
          <ScanBarcodeIcon />
          <span>
            {intl.formatMessage({
              id: 'quickOrder.scan.button',
              defaultMessage: 'Scan barcodes'
            })}
          </span>
        </button>
      </div>
      <Transition show={scannerOpen}>
        <Dialog
          onClose={() => {
            closeProductList;
            closeScanner;
            setScanningPaused(false);
          }}
          className="relative z-50"
        >
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[460px]">
              <div className="flex h-full flex-col">
                <div className="mb-4 flex items-center justify-between">
                  {showProductList ? (
                    <button
                      className="flex items-center gap-x-2"
                      type="button"
                      onClick={closeProductList}
                    >
                      <ChevronLeftIcon className="h-6 w-6" />
                      {intl.formatMessage({
                        id: 'quickOrder.scan.back',
                        defaultMessage: 'Back to scanner'
                      })}
                    </button>
                  ) : (
                    <h2>
                      {intl.formatMessage({
                        id: 'quickOrder.scan.title',
                        defaultMessage: 'Scanner'
                      })}
                    </h2>
                  )}
                  <button
                    aria-label="Close cart"
                    onClick={() => {
                      closeProductList();
                      closeScanner();
                      setScanningPaused(false);
                    }}
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
                <div
                  className={clsx('relative h-fit min-h-12', showProductList ? 'hidden' : 'block')}
                >
                  <div id="reader" className="h-full w-full" onClick={handleResumeScan}></div>
                  {scanningPaused ? (
                    isSearchingProduct ? (
                      <div className="absolute bottom-0 left-0 flex h-full w-full items-center justify-center bg-[rgba(9,9,9,0.46)] text-center text-white">
                        <LoadingDots className="bg-white" />{' '}
                        {intl.formatMessage({
                          id: 'quickOrder.scan.searching',
                          defaultMessage: 'searching product'
                        })}
                      </div>
                    ) : (
                      <p
                        className="absolute bottom-0 left-0 flex h-full w-full flex-col items-center justify-center bg-[rgba(9,9,9,0.46)] text-center text-white"
                        onClick={handleResumeScan}
                      >
                        <span>{`${scannedProductId} ${scanProductError ? 'not found' : 'was added successfully'}.`}</span>
                        <span className="text-sm italic">
                          {intl.formatMessage({
                            id: 'quickOrder.scan.resume',
                            defaultMessage: 'Click to resume scanning'
                          })}
                        </span>
                      </p>
                    )
                  ) : null}
                  <div className="absolute bottom-4 right-4">
                    <button
                      type="button"
                      className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-green-500"
                      onClick={openProductList}
                    >
                      <ShoppingCartIcon className="h-5 w-5 text-white" />
                      {scannedProducts.length > 0 && (
                        <div
                          className={clsx(
                            'absolute right-0 top-0 -mr-2 -mt-2 rounded-full bg-blue-600 text-xs font-medium text-white',
                            // set width based on sum of product quantities
                            scannedProducts.reduce((sum, product) => sum + product.quantity, 0) > 9
                              ? scannedProducts.reduce(
                                  (sum, product) => sum + product.quantity,
                                  0
                                ) > 99
                                ? 'w-8'
                                : 'w-6'
                              : 'w-4'
                          )}
                        >
                          {scannedProducts.reduce((sum, product) => sum + product.quantity, 0) > 99
                            ? '99+'
                            : scannedProducts.reduce((sum, product) => sum + product.quantity, 0)}
                        </div>
                      )}
                    </button>
                  </div>
                </div>
                <div className={clsx('flex-col', showProductList ? 'flex' : 'hidden')}>
                  {scannedProducts && scannedProducts.length > 0 ? (
                    <div className="flex flex-col gap-y-2 overflow-y-auto">
                      {scannedProducts.map((product, index) => (
                        <div
                          key={index}
                          className="relative flex grid-cols-[1fr_140px_24px] flex-col items-start gap-2 md:grid"
                        >
                          <div className="flex flex-col">
                            <span className="pr-5 font-medium md:pr-0">{product.name}</span>
                            <span className="text-sm">{product.id}</span>
                          </div>
                          <QuantityStepper
                            handleChange={handleQuantityChange}
                            id={product.id}
                            value={product.quantity}
                          />
                          <button
                            className="absolute right-0 top-0 flex h-6 items-center"
                            type="button"
                            onClick={() => handleRemoveScannedProduct(product.id)}
                          >
                            <Trash2Icon className="h-5 w-5" />
                          </button>
                        </div>
                      ))}
                      <AddToCart
                        productsToAdd={formatToProductToAdd(scannedProducts)}
                        availableForSale={true}
                        afterSubmit={() => {
                          setScannedProducts([]);
                          handleResumeScan();
                          closeProductList();
                        }}
                      />
                    </div>
                  ) : (
                    <div className="">
                      {intl.formatMessage({
                        id: 'quickOrder.scan.noProducts',
                        defaultMessage: 'No products scanned yet'
                      })}
                    </div>
                  )}
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
