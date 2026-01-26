import Link from "next/link";
import ButtonComponent from "../../shared/components/ButtonComponent";

const HeroBox = () => {
    return (
        <div className="bg-white p-8 rounded-lg shadow-lg mx-auto max-w-[1240px] opacity-70 flex-col items-center justify-center text-center gap-4">
            <h1 className="text-4xl font-bold text-black p-2">Warsztat Mechaniki Pojazdowej</h1>
            <p className="p-2">Od lat zjamujemy sie mechaniką samochodową</p>
            <p className="p-2">Nasze doswiadczenie i pasja sprawiaja, ze wlasciciele jak i samochody sa zadowoleni z naszych uslug</p>
            <p className="p-2">Zadzwoń: <Link href="tel:+48123456789" className="text-[red] font-bold">+48 123 456 789</Link></p>
            <ButtonComponent text="Zadzwoń" link="tel:+48123456789"/>
        </div>
    )
}

export default HeroBox;