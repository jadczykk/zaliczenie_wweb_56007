import HeroBox from "./components/HeroBox";

const Hero = () => {
    return (
        <div 
        id="kontakt"
            className="bg-cover bg-center bg-no-repeat w-full py-[160px]"
            style={{
                backgroundImage: 'url("/mechanik/car-repair-362150_1280.jpg")'
            }}
        >
            <HeroBox />
        </div>
    )
}

export default Hero;