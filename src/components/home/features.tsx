import featureIcons from "@/data/feature-icons.json";

const icons = featureIcons as Array<{ title: string; desc: string; svg: string }>;

export function Features() {
  return (
    <section className="bg-[#fdf9f8]">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-y-5 px-4 py-6 md:grid-cols-4 md:gap-y-0 md:px-0 md:py-9 xl:min-h-[163px] xl:items-center">
        {icons.map((item, i) => (
          <div
            key={item.title}
            className={`flex flex-col items-center justify-center gap-2 text-center md:flex-row md:gap-4 md:text-start ${
              i > 0 ? "md:border-s md:border-[#eee2df]" : ""
            }`}
          >
            <span
              className="order-1 block h-[48px] w-[48px] shrink-0 text-rose md:order-2 md:h-[64px] md:w-[64px] [&_svg]:h-full [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: item.svg }}
            />
            <div className="order-2 md:order-1">
              <p className="text-[14.5px] font-medium leading-[1.8] text-[#393737] md:text-[18px]">
                {item.title}
              </p>
              <p className="mt-0.5 text-[11.5px] leading-[1.7] text-[#777] md:mt-1 md:text-[14px]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
