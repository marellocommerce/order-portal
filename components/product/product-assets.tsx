import { FileIcon, ImageIcon } from 'lucide-react';

export function ProductAssets() {
  return (
    <div className="lg:col-span-6">
      <h2 className="mb-4 text-3xl uppercase">Assets</h2>
      <div className="rounded-lg bg-slate-100 p-4">
        <div className="mb-1 hidden grid-cols-[5fr_1fr_1.5fr_2fr] gap-x-2 md:grid">
          <span className="font-medium">Name</span>
          <span className="font-medium">Type</span>
          <span className="sr-only">View</span>
          <span className="sr-only">Download</span>
        </div>
        <div className="flex flex-col gap-y-4 md:gap-y-2">
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            {/* image */}
            <span className="flex w-full gap-x-2">
              <ImageIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>Tectum - Work Safety Helmet</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>JPEG</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            <span className="flex w-full gap-x-2">
              <FileIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>User manual TECTUM</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>PDF</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            <span className="flex w-full gap-x-2">
              <FileIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>EU Declaration of Conformity Tectum</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>PDF</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            <span className="flex w-full gap-x-2">
              <FileIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>EN 397</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>PDF</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/EN_397.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/EN_397.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            <span className="flex w-full gap-x-2">
              <FileIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>EN 12492</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>PDF</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/EN_12492.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/EN_12492.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center">
            <span className="flex w-full gap-x-2">
              <FileIcon className="hidden h-6 w-6 md:block" />
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">Name</span>
                <span>Inspection Instruction Helmets</span>
              </div>
            </span>
            <div className="flex w-full justify-between">
              <span className="font-medium md:hidden">Type</span>
              <span>PDF</span>
            </div>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/Pruefanweisung_Helm.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View
            </a>
            <a
              className="btn btn-secondary"
              href="https://avs.edelrid.com/images/attribut/Pruefanweisung_Helm.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
