function ProductCard({ image, label, title, price, rating, badge }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.4rem] bg-[#ecece5]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur">
          {badge}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          <span className="mr-1 text-lime">★</span>
          {rating}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-quiet">
            {label}
          </p>
          <h3 className="mt-1.5 line-clamp-2 text-sm font-medium leading-5 text-ink sm:text-[15px]">
            {title}
          </h3>
        </div>
        <p className="shrink-0 pt-4 text-sm font-semibold text-ink">
          {price}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
