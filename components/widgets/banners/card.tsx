'use client';

import clsx from 'clsx';
import { useIntl } from 'react-intl';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircleIcon, MessageCircleWarningIcon } from 'lucide-react';

const Card = ({ items }: { items: any[] }) => {
  const intl = useIntl();

  return (
    <div className="flex flex-col gap-y-4">
      {items.map((item, index) => {
        const { id, name, image, link } = item;

        return (
          <div className={clsx('card flex w-full overflow-hidden !p-0')} key={id} aria-label={name}>
            <Link href={link} className="flex w-full">
              {image && (
                <Image
                  src={image}
                  alt={name}
                  className="w-auto"
                  width={0}
                  height={0}
                  sizes="480px"
                  style={{ width: '100%', height: 'auto' }} // optional
                  priority
                />
              )}
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
