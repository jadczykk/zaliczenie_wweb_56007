import Image from "next/image";

const LogoComponent = () => {
    return (
        <div className="flex gap-2 items-center">
            <Image src="/mechanik/logo.png" alt="mechanik logo" width={100} height={100} />
            <p className="text-white text-2xl font-bold">Auto-Mega</p>
        </div>
    )
}

export default LogoComponent;