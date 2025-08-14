'use client';

import { FormEvent, useRef, useState, Fragment } from 'react';
import { CartItemError, CartItemSuccess } from 'lib/marello/types';
import { addToCart } from 'lib/marello';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import clsx from 'clsx';
import { FileUpIcon, FileDownIcon, InfoIcon, XIcon } from 'lucide-react';
import { Dialog, Transition } from '@headlessui/react';
import { useIntl } from 'react-intl';

export default function UploadFileForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsedData, setParsedData] = useState<any[]>([]); // State to hold parsed data
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);
  const intl = useIntl();

  // Handle file parsing when a file is selected
  const handleFileChange = (file: File) => {
    const fileType = file.type;
    const fileName = file.name;
    // Update the file name in the UI
    setFileName(fileName);

    const isExcel =
      fileName.endsWith('.xls') || fileName.endsWith('.xlsx') || fileName.endsWith('.ods');

    if (isExcel) {
      // Handle XLSX/XLS files
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });

        const sheetName = workbook.SheetNames[0];
        if (sheetName) {
          const worksheet = workbook.Sheets[sheetName];

          if (!worksheet) {
            console.error('No worksheet found');
            return;
          }
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          setParsedData(jsonData); // Set parsed data in state
        } else {
          console.error('No sheets found in the workbook');
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (fileType === 'text/csv' || fileName.endsWith('.csv')) {
      // Handle CSV files
      Papa.parse(file, {
        complete: (result) => {
          setParsedData(result.data); // Set parsed data in state
        },
        header: true,
        newline: '\n',
        transformHeader: (header) => header.trim(),
        transform: (value) => value.trim()
      });
    } else {
      console.error('Unsupported file type');
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (parsedData.length === 0) {
      toast.error(
        intl.formatMessage({
          id: 'quickOrder.error.invalidFileStructure',
          defaultMessage: 'Invalid file structure. Please check the file structure and try again.'
        })
      );
      return;
    }

    const formattedData = parsedData.map((item) => {
      const itemId = item.sku || item.Sku || item.SKU;
      const quantity = item.quantity || item.Quantity || item.Quantity;
      return {
        id: itemId ? itemId.toString() : '',
        quantity: quantity ? parseInt(quantity.toString(), 10) : 1
      };
    });

    if (formattedData.length === 0) {
      toast.error(
        intl.formatMessage({
          id: 'quickOrder.error.invalidFileStructure',
          defaultMessage: 'Invalid file structure. Please check the file structure and try again.'
        })
      );
      return;
    }

    const addToCartResponse = await addToCart({ productsToAdd: formattedData });

    if (addToCartResponse.cartItems.length > 0) {
      if (formRef.current) {
        formRef.current.reset();
      }
      setParsedData([]); // Clear parsed data after successful submission
      setFileName(''); // Clear parsed data after successful submission
      const successfulProducts =
        addToCartResponse?.cartItems
          .map((cartItem: CartItemSuccess) => cartItem.productId)
          .join(', ') || 'Unknown products';
      const successfulCount = addToCartResponse.cartItems.length;

      toast.success(
        intl.formatMessage(
          {
            id: 'quickOrder.success.addedProducts',
            defaultMessage: '{count} product(s) added successfully.'
          },
          {
            count: successfulCount
          }
        )
      );
    }

    if (addToCartResponse.errors.length > 0) {
      const failedProducts =
        addToCartResponse?.errors.map((error: CartItemError) => error.productId).join(', ') ||
        'Unknown error';

      const failedCount = addToCartResponse.errors.length;

      toast.error(
        intl.formatMessage(
          {
            id: 'quickOrder.error.addedProducts',
            defaultMessage:
              'There was an error adding {count} product(s). The product(s) may no longer be available, or there might be a typo.'
          },
          {
            count: failedCount
          }
        )
      );
    }
  }

  // Trigger the hidden file input click
  const handleCustomFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // Handle drop event to get the dropped file
  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault(); // Prevent default behavior
    setIsDragging(false); // Reset dragging state
    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      if (files[0]) {
        handleFileChange(files[0]); // Handle the dropped file
      }
    }
  };

  return (
    <>
      <form className="lg:pl-8 lg:pr-4" ref={formRef} onSubmit={handleSubmit}>
        <div>
          <h2 className="mb-4 text-2xl uppercase lg:mb-8">
            {intl.formatMessage({
              id: 'quickOrder.uploadFile',
              defaultMessage: 'Upload File'
            })}
          </h2>
          <div className="flex flex-col gap-y-4">
            <input
              type="file"
              name="file"
              id="file"
              accept=".csv, .xlsx, .xls, .ods"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileChange(file);
              }}
              ref={fileInputRef}
              hidden
            />

            <div
              className={clsx(
                'transition-bg flex flex-col items-center justify-center gap-4 rounded-md border-2 border-dashed border-gray-400 p-8 text-center duration-200',
                isDragging ? 'bg-slate-200' : 'bg-white'
              )}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <span className="">
                {intl.formatMessage(
                  {
                    id: 'quickOrder.uploadInstructions',
                    defaultMessage: 'Drag & drop a <b>.CSV, .XLS OR .ODS</b> file or'
                  },
                  {
                    b: (chunks: any) => <span className="font-semibold">{chunks}</span>
                  }
                )}
              </span>
              <button
                className="btn btn-primary h-12 min-w-[224px] gap-x-2"
                type="button"
                onClick={handleCustomFileClick}
              >
                <FileUpIcon className="h-6 w-6 text-white" />
                {intl.formatMessage({
                  id: 'quickOrder.uploadFileButton',
                  defaultMessage: 'Upload File'
                })}
              </button>
              <div>
                {intl.formatMessage(
                  {
                    id: 'quickOrder.uploadedFile',
                    defaultMessage: '<b>Uploaded File:</b> {fileName}'
                  },
                  {
                    b: (chunks: any) => <strong className="font-medium">{chunks}</strong>,
                    fileName:
                      fileName ||
                      intl.formatMessage({
                        id: 'quickOrder.noFileSelected',
                        defaultMessage: 'No file selected'
                      })
                  }
                )}
              </div>
              <button
                className="flex items-center gap-x-2 font-medium"
                type="button"
                onClick={() => setInfoDialogOpen(true)}
              >
                <InfoIcon className="h-5 w-5" />
                {intl.formatMessage({
                  id: 'quickOrder.fileStructureHelp',
                  defaultMessage: 'What file structure is accepted'
                })}
              </button>
            </div>
          </div>
          <div className="col-span-full mt-8 flex justify-end">
            <button
              className="btn btn-primary h-12 min-w-[224px]"
              type="submit"
              disabled={!fileName}
            >
              {intl.formatMessage({
                id: 'submit.label',
                defaultMessage: 'Submit'
              })}
            </button>
          </div>
        </div>
      </form>
      <Transition show={infoDialogOpen}>
        <Dialog onClose={() => setInfoDialogOpen(false)} className="relative z-50">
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
          <Dialog.Panel className="fixed left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-4 border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[700px]">
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => setInfoDialogOpen(false)}
                aria-label="Delete shopping list"
                className="ease absolute right-4 top-4 flex h-5 w-5"
              >
                <XIcon className="h-5 w-5" />
              </button>
              <h2 className="text-xl font-semibold">
                {intl.formatMessage({
                  id: 'quickOrder.acceptedFileStructure',
                  defaultMessage: 'Accepted file structure'
                })}
              </h2>
              <p className="mt-4">
                {intl.formatMessage({
                  id: 'quickOrder.acceptedFileStructureDescription',
                  defaultMessage:
                    'The file should contain the following columns: sku, quantity. The first row should contain the headers.'
                })}
              </p>
              <p className="pt-4">
                {intl.formatMessage({
                  id: 'quickOrder.fileStructureExample',
                  defaultMessage: 'We have prepared some example files below::'
                })}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-x-4">
                <div className="flex flex-col items-center gap-y-2">
                  <h3 className="font-semibold">
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.csv',
                      defaultMessage: 'CSV File'
                    })}
                  </h3>
                  <a
                    className="btn btn-primary w-full gap-x-2"
                    href={'/example-files/csv-example.csv'}
                    download
                  >
                    <FileDownIcon className="h-5 w-5 text-white" />
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.download',
                      defaultMessage: 'Download'
                    })}
                  </a>
                </div>
                <div className="flex flex-col items-center gap-y-2">
                  <h3 className="font-semibold">
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.xls',
                      defaultMessage: 'XLS File'
                    })}
                  </h3>
                  <a
                    className="btn btn-primary w-full gap-x-2"
                    href={'/example-files/xlsx-example.xlsx'}
                    download
                  >
                    <FileDownIcon className="h-5 w-5 text-white" />
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.download',
                      defaultMessage: 'Download'
                    })}
                  </a>
                </div>
                <div className="flex flex-col items-center gap-y-2">
                  <h3 className="font-semibold">
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.ods',
                      defaultMessage: 'ODS File'
                    })}
                  </h3>
                  <a
                    className="btn btn-primary w-full gap-x-2"
                    href={'/example-files/ods-example.ods'}
                    download
                  >
                    <FileDownIcon className="h-5 w-5 text-white" />
                    {intl.formatMessage({
                      id: 'quickOrder.exampleFile.download',
                      defaultMessage: 'Download'
                    })}
                  </a>
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </Transition>
    </>
  );
}
