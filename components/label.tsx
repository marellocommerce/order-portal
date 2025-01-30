import clsx from 'clsx';
import Price from './price';

const Label = ({
  title,
  defaultPrice,
  specialPrice,
  currencyCode,
  position = 'bottom'
}: {
  title: string;
  defaultPrice: string;
  specialPrice: string;
  currencyCode: string;
  position?: 'bottom' | 'center';
}) => {
  return (
    <div
      className={clsx('absolute bottom-0 left-0 flex w-full px-4 pb-4 @container/label', {
        'lg:px-20 lg:pb-[35%]': position === 'center'
      })}
    >
      <div className="flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
        <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">{title}</h3>
        {specialPrice ? (
          <Price
            className="line-through"
            amount={defaultPrice}
            currencyCode={currencyCode}
            currencyCodeClassName="hidden"
          />
        ) : (
          <Price
            className=""
            amount={defaultPrice}
            currencyCode={currencyCode}
            currencyCodeClassName="hidden @[275px]/label:inline"
          />
        )}
        {specialPrice ? (
          <Price
            className="ml-2"
            amount={specialPrice}
            currencyCode={currencyCode}
            currencyCodeClassName="hidden @[275px]/label:inline"
          />
        ) : null}
      </div>
    </div>
  );
};

export default Label;
