'use client';

import { FormEvent, useRef, useState, useEffect, Fragment } from 'react';
import toast from 'react-hot-toast';
import { addToCart } from 'lib/marello';
import { ProductToAdd, CartItemError, CartItemSuccess } from 'lib/marello/types';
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

export default function ProductScan() {
  const formRef = useRef<HTMLFormElement>(null);

  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [showProductList, setShowProductList] = useState(false);
  const [scannedProducts, setScannedProducts] = useState<ProductToAdd[]>([]);
  const [scanningPaused, setScanningPaused] = useState(false);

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
          handleScanProduct(decodedText);
          html5QrCode.pause(true);
          setScanningPaused(true);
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

  function handleScanProduct(id: string) {
    setScannedProducts((prev) => {
      const existingProduct = prev.find((product) => product.id === id);

      if (existingProduct) {
        return prev.map((product) =>
          product.id === id ? { ...product, quantity: product.quantity + 1 } : product
        );
      } else {
        return [...prev, { id, quantity: 1 }];
      }
    });
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const value = Number(e.target.value);
    if (value === 0) return;

    setScannedProducts((prev) =>
      prev.map((item) => (item.id === id ? { id, quantity: value } : item))
    );
  };

  const handleRemoveScannedProduct = (id: string) => {
    setScannedProducts((prev) => prev.filter((product) => product.id !== id));
  };

  function handleResumeScan() {
    if (html5QrCodeRef.current && scanningPaused) {
      html5QrCodeRef.current.resume();
      setScanningPaused(false);
    }
  }

  return (
    <>
      <div>
        <button
          className="btn h-12 gap-x-2 bg-green-500 text-white"
          type="button"
          onClick={openScanner}
        >
          <ScanBarcodeIcon />
          <span className="hidden md:block">Scan QR</span>
        </button>
      </div>
      <Transition show={scannerOpen}>
        <Dialog
          onClose={() => {
            closeProductList;
            closeScanner;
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
                      Back to scanner
                    </button>
                  ) : (
                    <h2>Scanner</h2>
                  )}
                  <button
                    aria-label="Close cart"
                    onClick={() => {
                      closeProductList();
                      closeScanner();
                    }}
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
                <div className={clsx('relative h-fit', showProductList ? 'hidden' : 'block')}>
                  <div id="reader" className="h-full w-full" onClick={handleResumeScan}></div>
                  {scanningPaused && (
                    <p
                      className="absolute bottom-0 left-0 flex h-full w-full items-center justify-center bg-[rgba(9,9,9,0.46)] text-center text-white"
                      onClick={handleResumeScan}
                    >
                      Product added. Click to resume scanning
                    </p>
                  )}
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
                    <div className="flex flex-col gap-y-2">
                      {scannedProducts.map((product, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-[1fr_140px_24px] items-center gap-x-2"
                        >
                          <span className="text-lg">{product.id}</span>
                          <QuantityStepper
                            handleChange={handleQuantityChange}
                            id={product.id}
                            value={product.quantity}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveScannedProduct(product.id)}
                          >
                            <Trash2Icon className="h-5 w-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="">No scanned products.</div>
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
