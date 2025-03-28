import { DocumentIcon, PhotoIcon } from '@heroicons/react/24/outline';

export function ProductAssets() {
  return (
    <div className="col-span-2">
      <h2 className="mb-4 text-3xl font-thin uppercase">Assets</h2>
      <div className="rounded-lg bg-slate-100 p-4">
        <div className="mb-1 grid grid-cols-[5fr_1fr_1.5fr_2fr] gap-x-2">
          <span className="font-medium">Name</span>
          <span className="font-medium">Type</span>
          <span className="sr-only">Preview</span>
          <span className="sr-only">Download</span>
        </div>
        <div className="flex flex-col gap-y-2">
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            {/* image */}
            <span className="flex gap-x-2">
              <PhotoIcon className="h-6 w-6" />
              Tectum - Work Safety Helmet
            </span>
            <span>JPEG</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
              href="https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            <span className="flex gap-x-2">
              <DocumentIcon className="h-6 w-6" />
              User manual TECTUM
            </span>
            <span>PDF</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            <span className="flex gap-x-2">
              <DocumentIcon className="h-6 w-6" />
              EU Declaration of Conformity Tectum
            </span>
            <span>PDF</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            <span className="flex gap-x-2">
              <DocumentIcon className="h-6 w-6" />
              EN 397
            </span>
            <span>PDF</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/EN_397.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/EN_397.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            <span className="flex gap-x-2">
              <DocumentIcon className="h-6 w-6" />
              EN 12492
            </span>
            <span>PDF</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/EN_12492.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/EN_12492.pdf"
              target="_blank"
              download
            >
              Download
            </a>
          </div>
          {/* PDF */}
          <div className="grid grid-cols-[5fr_1fr_1.5fr_2fr] items-center gap-x-2">
            <span className="flex gap-x-2">
              <DocumentIcon className="h-6 w-6" />
              Inspection Instruction Helmets
            </span>
            <span>PDF</span>
            <a
              className="btn bg-slate-500 text-center text-white"
              href="https://avs.edelrid.com/images/attribut/Pruefanweisung_Helm.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Preview
            </a>
            <a
              className="btn bg-slate-700 text-center text-white"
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
