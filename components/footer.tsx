import {
    FaFacebook,
    FaTwitter,
    FaYoutube,
    FaLinkedin,
    FaChevronRight,
    FaPhone,
} from "react-icons/fa";

export default function Footer() {
    return (
        // <footer
        //   className="relative bg-cover bg-center text-white"
        //   style={{
        //     backgroundImage: "url('/images/footer-bg.jpg')",
        //   }}
        // >
        <footer className="relative bg-neutral-900 text-white">
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/65"></div>

            {/* Floating buttons */}
            {/* <div className="fixed left-0 bottom-28 z-50 flex flex-col gap-4">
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
            </div> */}

            <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
                    {/* Contact */}
                    <div>
                        <FooterTitle title="THÔNG TIN LIÊN HỆ" />

                        <h3 className="mb-5 text-sm font-bold uppercase">
                            CÔNG TY TNHH SẢN XUẤT BAO BÌ
                        </h3>

                        <div className="space-y-4 text-sm leading-6">
                            <p>
                                Địa chỉ: TP.HCM.
                            </p>

                            <p>Điện thoại: 0987.444.555</p>
                            <p>Phone: 0974.777.666</p>
                            <p>Email: [EMAIL_ADDRESS]</p>
                        </div>
                    </div>

                    {/* Customer care */}
                    <div>
                        <FooterTitle title="CHĂM SÓC KHÁCH HÀNG" />

                        <FooterLink text="Đổi trả hàng" />
                        <FooterLink text="Chính sách vận chuyển" />
                        <FooterLink text="Chính sách bảo mật" />
                    </div>

                    {/* Intro */}
                    <div>
                        <FooterTitle title="GIỚI THIỆU" />

                        <FooterLink text="Về chúng tôi" />
                        <FooterLink text="Tin tức" />
                        <FooterLink text="Liên hệ" />
                    </div>

                    {/* Payment + Social */}
                    <div>
                        <FooterTitle title="THANH TOÁN" />

                        <div className="mb-6 grid grid-cols-4 gap-2">
                            <PaymentBox text="CARD" className="bg-yellow-400 text-white" />
                            <PaymentBox text="VISA" className="bg-white text-blue-700" />
                            <PaymentBox text="MC" className="bg-white text-red-500" />
                            <PaymentBox text="ZaloPay" className="bg-white text-blue-500" />
                            <PaymentBox text="momo" className="bg-white text-pink-600" />
                            <PaymentBox text="COD" className="bg-white text-red-500" />
                        </div>

                        <FooterTitle title="LIÊN KẾT MXH" />

                        <div className="flex gap-3">
                            <SocialIcon className="bg-blue-600">
                                <FaFacebook size={18} />
                            </SocialIcon>

                            <SocialIcon className="bg-sky-400">
                                <FaTwitter size={18} />
                            </SocialIcon>

                            <SocialIcon className="bg-pink-500">
                                <span className="text-sm font-bold">G+</span>
                            </SocialIcon>

                            <SocialIcon className="bg-red-600">
                                <FaYoutube size={18} />
                            </SocialIcon>

                            <SocialIcon className="bg-blue-500">
                                <FaLinkedin size={18} />
                            </SocialIcon>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-10 flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
                    <p>Copyright 2026 © </p>

                    <div className="flex items-center gap-8 opacity-80">
                        <span className="text-xs font-bold text-sky-400">Maestro</span>
                        <span className="text-xs font-bold text-sky-400">PayPal</span>
                        <span className="text-xs font-bold text-red-400">MasterCard</span>
                        <span className="text-xs font-bold text-blue-500">VISA</span>
                        <span className="text-xs font-bold text-gray-400">Discover</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterTitle({ title }: { title: string }) {
    return (
        <div className="mb-6">
            <h2 className="text-base font-bold uppercase">{title}</h2>
            <div className="mt-2 h-[2px] w-10 bg-white/60"></div>
        </div>
    );
}

function FooterLink({ text }: { text: string }) {
    return (
        <a
            href="#"
            className="flex items-center border-b border-white/20 py-3 text-sm transition hover:text-sky-300"
        >
            <FaChevronRight size={16} className="mr-2" />
            {text}
        </a>
    );
}

function PaymentBox({
    text,
    className = "",
}: {
    text: string;
    className?: string;
}) {
    return (
        <div
            className={`flex h-8 items-center justify-center rounded text-xs font-bold ${className}`}
        >
            {text}
        </div>
    );
}

function SocialIcon({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <a
            href="#"
            className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:scale-110 ${className}`}
        >
            {children}
        </a>
    );
}