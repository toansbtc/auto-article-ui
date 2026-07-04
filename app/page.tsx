import ArticleList from "@/components/articleCard";
import {
  ArrowRight,
  Award,
  Headphones,
  Palette,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { FaPhone } from "react-icons/fa";

const categories = [
  {
    title: "Bao bì may mặc",
    image: "/images/category-fashion.jpg",
  },
  {
    title: "Túi zipper, ziplock",
    image: "/images/category-zipper.jpg",
  },
  {
    title: "Bao bì thực phẩm",
    image: "/images/category-food.jpg",
  },
  {
    title: "Bao bì cà phê",
    image: "/images/category-coffee.jpg",
  },
];

const products = [
  "Túi zipper đáy đứng",
  "Túi 3 biên đựng thực phẩm",
  "Túi cà phê có van",
  "Túi hút chân không",
  "Cuộn màng đóng gói",
  "Túi zip có móc treo",
  "Túi 8 cạnh cao cấp",
  "Bao bì bánh kẹo",
];


export default function MainPage() {
  return (
    <main style={{ fontFamily: "system-ui" }}>
      <Hero />
      <ServiceBar />
      <About />
      <Categories />
      <Products />
      <ArticleList />
      <WhyChooseUs />
      <FloatingButtons />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-700 to-emerald-700">
      <div className="absolute inset-0 bg-[url('/images/hero_banner.png')] bg-cover bg-center opacity-20" />

      <div className="relative mx-auto grid min-h-[480px] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div className="text-white">
          <p className="mb-4 inline-block rounded-full bg-white/15 px-5 py-2 text-sm font-bold backdrop-blur">
            Nhà máy sản xuất bao bì tại TPHCM
          </p>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Bao bì đẹp hơn, bán hàng mạnh hơn
          </h1>

          <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-white/90">
            Chuyên sản xuất túi zipper, túi 3 biên, 4 biên, 8 cạnh, bao bì thực
            phẩm, túi cà phê, túi hút chân không và cuộn màng đóng gói tự động.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-red-500 px-7 py-4 font-bold text-white shadow-xl shadow-red-500/25 hover:bg-red-600"
            >
              Nhận báo giá nhanh
              <ArrowRight size={18} />
            </a>

            <a
              href="#"
              className="rounded-full border border-white/40 px-7 py-4 font-bold text-white hover:bg-white hover:text-teal-800"
            >
              Xem sản phẩm
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-white/10 blur-3xl" />
          {/* <img
            src="/images/hero-products.png"
            alt="Sản phẩm bao bì"
            className="relative mx-auto max-h-[420px] object-contain drop-shadow-2xl"
          /> */}
        </div>
      </div>

      <div className="h-8 bg-[linear-gradient(90deg,#7c3f16,#d6a15a,#7c3f16)]" />
    </section>
  );
}

function ServiceBar() {
  const services = [
    {
      icon: Headphones,
      text: "Tư vấn chất liệu",
    },
    {
      icon: Palette,
      text: "Hỗ trợ thiết kế",
    },
    {
      icon: Truck,
      text: "Giao hàng đúng tiến độ",
    },
    {
      icon: Award,
      text: "Đảm bảo chất lượng",
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white">
              <Icon size={28} />
            </div>
            <span className="font-bold text-red-500">{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-2">
        <div className="relative bg-[url('/images/about-factory.jfif')] bg-cover bg-center opacity-100"
        >
          {/* <img
            src="/images/about-factory.jfif"
            alt="Nhà máy bao bì"
            className="rounded-[2rem] shadow-2xl"
          /> */}

          {/* <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 p-5 shadow-xl backdrop-blur">
            <div className="text-4xl font-black text-red-500">10+</div>
            <div className="font-bold text-gray-700">Năm kinh nghiệm</div>
          </div> */}
        </div>

        <div>
          <p className="mb-3 font-bold uppercase tracking-widest text-red-500">
            Về công ty chúng tôi
          </p>

          <h2 className="text-3xl font-black leading-tight text-gray-900 md:text-5xl">
            Sản xuất và in ấn bao bì chuyên nghiệp
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Chúng tôi cung cấp giải pháp bao bì theo yêu cầu: thiết kế, chọn vật
            liệu, in ấn và gia công thành phẩm. Sản phẩm phù hợp cho thực phẩm,
            cà phê, mỹ phẩm, may mặc và nhiều ngành hàng khác.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <Stat number="10+" label="Năm kinh nghiệm" />
            <Stat number="500+" label="Khách hàng" />
            <Stat number="24h" label="Tư vấn nhanh" />
            <Stat number="QC" label="Kiểm soát chất lượng" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="text-2xl font-black text-red-500">{number}</div>
      <div className="mt-1 text-sm font-bold text-gray-600">{label}</div>
    </div>
  );
}

function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle
          subtitle="Danh mục"
          title="Các nhóm bao bì thông dụng"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <a
              key={item.title}
              href="#"
              className="group overflow-hidden rounded-3xl bg-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <h3 className="absolute bottom-5 left-5 right-5 text-xl font-black text-white">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center justify-between p-5 font-bold text-red-500">
                <span>Xem chi tiết</span>
                <ArrowRight size={18} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle subtitle="Sản phẩm" title="Sản phẩm nổi bật" />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item, index) => (
            <div
              key={item}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 bg-gray-100">
                {index === 0 && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                    Nổi bật
                  </span>
                )}

                <img
                  // src={`/images/product-${index + 1}.jpg`}
                  src={`/images/product_icon.jpg`}
                  alt={item}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="line-clamp-2 min-h-[52px] font-black uppercase text-gray-800">
                  {item}
                </h3>

                <div className="mt-5 flex items-center justify-between">
                  <span className="font-bold text-red-500">Liên hệ</span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white">
                    <ShoppingBag size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    "Máy in hiện đại",
    "Màu sắc sắc nét",
    "Giao hàng đúng hẹn",
    "Báo giá nhanh",
  ];

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.35),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-4">
        <SectionTitle
          subtitle="Lý do chọn chúng tôi"
          title="Đẹp — bền — đúng tiến độ"
          light
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500">
                <ShieldCheck />
              </div>
              <h3 className="text-xl font-black">{item}</h3>
              <p className="mt-4 leading-7 text-white/75">
                Quy trình sản xuất rõ ràng, tư vấn kỹ vật liệu và kiểm soát chất
                lượng trước khi giao hàng.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingButtons() {
  return (
    <div className="fixed left-2 bottom-18 z-50 flex flex-col gap-4">
      <a
        href="tel:0987444916"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 shadow-lg"
      >
        <FaPhone size={34} fill="white" />
      </a>

      <a
        href="#"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-lg font-bold shadow-lg"
      >
        Zalo
      </a>
    </div>
  );
}

function SectionTitle({
  subtitle,
  title,
  light = false,
}: {
  subtitle: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-bold uppercase tracking-widest text-red-500">
        {subtitle}
      </p>
      <h2
        className={`mt-3 text-3xl font-black md:text-5xl ${light ? "text-white" : "text-gray-900"
          }`}
      >
        {title}
      </h2>
    </div>
  );
}