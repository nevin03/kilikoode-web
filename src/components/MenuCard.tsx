import Image from "next/image";
import Link from "next/link";
import { hasOffer, rupee, type MenuItem } from "@/lib/menu";
import { markOpenedFromList } from "@/lib/sheet-nav";
import styles from "./MenuBrowser.module.css";

type Props = {
  item: MenuItem;
  index: number; // position in the grid, used to stagger the entrance animation
};

export default function MenuCard({ item, index }: Props) {
  const offer = hasOffer(item);
  const percentOff = offer ? Math.round((1 - item.offerPrice / item.price) * 100) : 0;

  return (
    <Link
      href={`/?dish=${item.id}`}
      scroll={false}
      onClick={markOpenedFromList}
      className={styles.card}
      style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
      aria-label={`${item.name}, ${rupee(offer ? item.offerPrice : item.price)}`}
    >
      <div className={styles.photo}>
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1080px) 300px, (min-width: 720px) 33vw, 50vw"
            className={styles.img}
          />
        ) : null}
        {offer && <span className={styles.tag}>{percentOff}% off</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.desc}>{item.shortDescription}</p>
        <Price item={item} />
      </div>
    </Link>
  );
}

export function Price({ item, large }: { item: { price: number; offerPrice: number }; large?: boolean }) {
  const offer = hasOffer(item);
  return (
    <div className={`${styles.price} ${large ? styles.priceLarge : ""}`}>
      <span className={styles.now}>{rupee(offer ? item.offerPrice : item.price)}</span>
      {offer && <span className={styles.was}>{rupee(item.price)}</span>}
    </div>
  );
}
