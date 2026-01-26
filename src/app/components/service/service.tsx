
import { services } from "@/app/data/services";
import ServiceBox from "./components/ServiceBox";
import ServiceTitle from "./components/ServiceTitle";

const Service = () => {
    return (
        <div className="w-full" id="oferta">
            <div className="mx-auto max-w-[1240px]">
                <ServiceTitle />
                <div className="grid md:grid-cols-3 gap-5">
                    {services.map((box) => (
                        <ServiceBox key={box.id} title={box.title} imag={box.imag} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Service;