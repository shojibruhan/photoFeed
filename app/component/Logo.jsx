import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <Image
        className="max-w-[100px] md:max-w-[165px]"
        src="/lws_logo.png"
        height={100}
        width={165}
        alt="lws"
      />
    </Link>
  );
};

export default Logo;
