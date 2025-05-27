'use client';
import { FileIcon, ImageIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

export function ProductAssets() {
  const intl = useIntl();

  const assets = [
    {
      name: 'Tectum - Work Safety Helmet',
      type: 'JPEG',
      viewUrl: 'https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m',
      downloadUrl: 'https://shopapi.edelrid.com/v1/media/image/edelrid/3658140/web-m'
    },
    {
      name: 'User manual TECTUM',
      type: 'PDF',
      viewUrl: 'https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf',
      downloadUrl: 'https://avs.edelrid.com/images/attribut/5XXXX_GAL_Tectum_ANSICHT.pdf'
    },
    {
      name: 'EU Declaration of Conformity Tectum',
      type: 'PDF',
      viewUrl: 'https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf',
      downloadUrl: 'https://avs.edelrid.com/images/attribut/88514-01_Tectum_EU-Conf.pdf'
    },
    {
      name: 'EN 397',
      type: 'PDF',
      viewUrl: 'https://avs.edelrid.com/images/attribut/EN_397.pdf',
      downloadUrl: 'https://avs.edelrid.com/images/attribut/EN_397.pdf'
    },
    {
      name: 'EN 12492',
      type: 'PDF',
      viewUrl: 'https://avs.edelrid.com/images/attribut/EN_12492.pdf',
      downloadUrl: 'https://avs.edelrid.com/images/attribut/EN_12492.pdf'
    },
    {
      name: 'Inspection Instruction Helmets',
      type: 'PDF',
      viewUrl: 'https://avs.edelrid.com/images/attribut/Pruefanweisung_Helm.pdf',
      downloadUrl: 'https://avs.edelrid.com/images/attribut/Pruefanweisung_Helm.pdf'
    }
  ];
  return (
    <div className="lg:col-span-6">
      <h2 className="mb-4 text-3xl uppercase">
        {intl.formatMessage({
          id: 'product.assets.title',
          defaultMessage: 'Assets'
        })}
      </h2>
      <div className="rounded-lg bg-slate-100 p-4">
        <div className="mb-1 hidden grid-cols-[5fr_1fr_1.5fr_2fr] gap-x-2 md:grid">
          <span className="font-medium">
            {intl.formatMessage({
              id: 'product.assets.items.name',
              defaultMessage: 'Name'
            })}
          </span>
          <span className="font-medium">
            {intl.formatMessage({
              id: 'product.assets.items.type',
              defaultMessage: 'Type'
            })}
          </span>
          <span className="sr-only">
            {intl.formatMessage({
              id: 'product.assets.items.view',
              defaultMessage: 'View'
            })}
          </span>
          <span className="sr-only">
            {intl.formatMessage({
              id: 'product.assets.items.download',
              defaultMessage: 'Download'
            })}
          </span>
        </div>
        <div className="flex flex-col gap-y-4 md:gap-y-2">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="flex flex-col gap-x-2 gap-y-2 md:grid md:grid-cols-[5fr_1fr_1.5fr_2fr] md:items-center"
            >
              <span className="flex w-full gap-x-2">
                {asset.type === 'JPEG' ? (
                  <ImageIcon className="hidden h-6 w-6 md:block" />
                ) : (
                  <FileIcon className="hidden h-6 w-6 md:block" />
                )}
                <div className="flex w-full justify-between">
                  <span className="font-medium md:hidden">
                    {intl.formatMessage({
                      id: 'product.assets.items.name',
                      defaultMessage: 'Name'
                    })}
                  </span>
                  <span>{asset.name}</span>
                </div>
              </span>
              <div className="flex w-full justify-between">
                <span className="font-medium md:hidden">
                  {intl.formatMessage({
                    id: 'product.assets.items.type',
                    defaultMessage: 'Type'
                  })}
                </span>
                <span>{asset.type}</span>
              </div>
              <a
                className="btn btn-secondary"
                href={asset.viewUrl}
                target="_blank"
                rel="noreferrer"
              >
                {intl.formatMessage({
                  id: 'product.assets.items.view',
                  defaultMessage: 'View'
                })}
              </a>
              <a className="btn btn-secondary" href={asset.downloadUrl} target="_blank" download>
                {intl.formatMessage({
                  id: 'product.assets.items.download',
                  defaultMessage: 'Download'
                })}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
