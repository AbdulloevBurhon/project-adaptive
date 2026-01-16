import { Button } from "@mui/material";
import { HeartPlus, Menu, MoveRight, Search } from "lucide-react";

import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
function App() {
  return (
    <div>
      <header className="min-w-81 flex items-center justify-between md:px-8 px-2 py-3 ">
        <div className="flex items-center gap-2">
          <img src="logo.png" alt="" />
          <div className="mr-2 hidden lg:block">
            <ul className="flex items-center text-[13px] gap-4">
              <li>Auto tinting</li>
              <li>Auto wrapping</li>
              <li>Car paint protection</li>
              <li>Residential tinting</li>
              <li>Commercial graphics </li>
              <li>Commercial graphics</li>
              <li>Commercial tinting</li>
              <li>Сontact</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-2 xsm:gap-6 items-center">
          <Search />
          <HeartPlus />

          <span className="flex lg:hidden">
            <Menu />
          </span>

          <div className="hidden xsm:flex">
            <Button
              size="small"
              variant="outlined"
              sx={{ borderRadius: "14px" }}
            >
              Book appointment
            </Button>
          </div>
        </div>
      </header>
      <section className="min-w-[320px] bg-[#212539] px-3 py-8 md:px-8 sm:px-4 xsm:px-4">
        <div className="flex flex-col 1xl:flex-row 1xl:items-center 1xl:gap-10">
          <div className="flex flex-col 1xl:w-1/2">
            <div className="order-1 mb-5">
              <div className="flex items-center gap-2 text-gray-500 mb-3">
                <p className="leading-none">Commercial tinting</p>
                <ArrowRightAltIcon sx={{ verticalAlign: "middle", mt: 0.4 }} />
              </div>
              <h1 className="text-white mb-3">
                Commercial Tinting by function
              </h1>
              <h1 className="text-white text-4xl">
                Commercial Tinting by function
              </h1>
            </div>

            <div className="order-2 sm:order-6 1xl:hidden sm:hidden">
              <div>
                <img src="car1.png" alt="" className="h-full m-auto" />
              </div>
            </div>
            <div className="order-2">
              <p className="text-sm text-white font-medium flex-start">
                Sed ut perspiciatis, unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam eaque
                <span className="block sm:hidden">
                  <img src="gr.png" alt="" className="m-auto" />
                </span>
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt, explicabo.
              </p>
            </div>
            <div className="order-3 mt-5 mb-4">
              <Button variant="contained" sx={{ borderRadius: 8 }}>
                Book appointment
              </Button>
            </div>
          </div>

          <div className="hidden 1xl:w-1/2 sm:flex">
            <img src="car11.png" alt="" className="h-full m-auto" />
          </div>
        </div>
      </section>
      <section className="min-w-[320px] px-4 py-5">
        <div
          className="
      flex flex-col gap-3
      w-full
      lg:max-w-4xl
      lg:items-start
      lg:px-0
      1xl:justify-start 1xl:m-auto 1xl:w-[60%]
    "
        >
          <h1 className="text-[26px] sm:text-3xl font-bold text-start ">
            Matte Carbon Fiber Vinyl Wrap
          </h1>

          <p className="text-left">
            outdoors in order to protect themselves from this radiation.
            However, your car also needs protection from the merciless rays. One
            of the tools you can use to reduce the damaging effects of UV
            radiation on your vehicle is tinting your car windows.
          </p>

          <p className="text-left">
            The most important benefits of tinting your car windows are:
          </p>

          <ul className="list-disc list-inside text-left">
            <li>Reducing the heat.</li>
            <li>Reducing glare.</li>
            <li>UV protection.</li>
            <li>Privacy.</li>
            <li>Holding together the glass shattered in an accident.</li>
          </ul>
          <h1 className="text-[26px] sm:text-3xl font-bold mt-20 text-start">
            Matte Carbon Fiber Vinyl Wrap
          </h1>
        </div>
      </section>
      <section className="min-w-[320px] px-4 py-5 mt-10">
        <div>
          <img src="car2.png" alt="" className="h-full! w-full! mb-20" />
        </div>
        <div
          className="    flex flex-col gap-3
      w-full
      lg:max-w-4xl
      lg:items-start
      lg:px-0
      1xl:justify-start 1xl:m-auto 1xl:w-[60%]"
        >
          <p>
            How much do you think it would cost to paint an average car? Have
            you ever tried to calculate it? The procedure is surely far from
            being inexpensive. And it is rarely paid out, as a re-painted
            vehicle automatically becomes cheaper. So, what are the options?
            Fortunately, the modern market is abound in a variety of vinyl
            wraps, offering a cheaper and faster solution than painting.
          </p>
          <p>
            The matte carbon fiber vinyl wrap we offer provides you with an
            excellent chance to change your vehicle’s style. The
            pressure-activated adhesives allow the re-using or re-positioning of
            the film, which makes the installation process quick and effortless.
            Our Chicago, IL-based company offers renowned brands and top
            manufacturers of this popular vinyl wrap in rolls of various sizes
            and thicknesses. We can always help you with finding the right
            amount of film, no matter what car you have, while our vinyl
            wrapping service is available for you 24/7.
          </p>
          <p>
            The matte carbon fiber wrap has been originally designed to provide
            opportunities for your vehicle’s style enhancement. It is possible
            to apply this film to any part of your car’s surface, both interior
            and exterior. This makes a wide range of designs available for your
            choice. So, whenever you want to alter your ride’s appearance, you
            can be sure the matte carbon fiber vinyl wrap is a perfect choice.
            The materials are soft and flexible, ensuring easy installation and
            high performance.
          </p>
          <p>
            The texture of the carbon fiber wrap is more than fascinating. It
            feels like real carbon, replicating the natural structure of this
            material to a great extent. With the help of our matte carbon fiber
            vinyl series, you are open to all kinds of vehicle customizing and
            personalization. These modern films, with the new 3D effect, are
            absolutely different from previous versions of printed carbon fiber.
            The latter looked artificial and non-natural. It looked like a cheap
            patterned replica, rather than true carbon. Nowadays, this situation
            has altered dramatically. Many of our clients at our Chicago, IL
            vinyl wrapping service have said they could not differentiate
            between the real and the wrapped carbon, and that it was by far more
            than they had expected.
          </p>
          <p>
            The installation of the matte carbon fiber vinyl wrap doesn’t differ
            much from the rest of the vinyl wrappings we offer. The basic
            requirements are: Keep the installation area clean and dust-proof.
            Try to make it as air-tight as possible to protect the surfaces from
            accidental dust particles, which can potentially ruin the wrap, thus
            decreasing its durability and longevity. You should apply the film
            only after the surface has been washed, dried out, and degreased. Be
            sure to check whether the cleaning agents you use contain ammonia.
            This substance works as a dissolvent, which will harm the vinyl
            wrap. Be sure to use a special primer for extremely curved areas,
            and stick to the temperature range. Check the instructions for more
            details, otherwise you are always welcome to contact us for useful
            tips, in Chicago, IL.
          </p>
          <p>The benefits of wrapping your car are as follows:</p>
          <ul className="list-disc list-inside text-left mb-30">
            <li>
              You can quickly change your vehicle’s color at a comparatively
              reasonable price.
            </li>
            <li>You save your money by avoiding professional painting.</li>
            <li>
              You provide a better resale value to your car by adding additional
              protection to its body parts.
            </li>
            <li>
              You get a choice of colors and effects, which cannot be replicated
              by conventional paint.
            </li>
            <li>
              You add exceptional style, luxury and individuality to your ride.
            </li>
            <li>
              You can always go back to your permanent color by removing the
              film.
            </li>
          </ul>
          <h1 className="text-[26px] sm:text-3xl font-bold text-start mb-10 ">
            Why A Matte Black Wrap?
          </h1>
          <p className="mb-30">
            Black color has always been a sign of luxury and exceptional style.
            It is elegant, eye-catching, luxurious, and enjoyable, while the
            matte effect adds a refined tone and a subtle accent. In addition,
            the matte effect is partially able to conceal minor marks and dust,
            which makes it much easier to keep clean. This is probably why this
            hue is very popular at our Chicago, IL vinyl wrapping service.
          </p>
          <h1 className="text-[26px] sm:text-3xl font-bold text-start mb-10  ">
            Satin black vinyl wrap
          </h1>
        </div>
      </section>
      <section className="min-w-[320px] px-4 py-5 1xl:justify-center">
        <div className="flex flex-col gap-5 1xl:w-[60%] m-auto ">
          <img src="car3.png" alt="" />
          <p className="leading-8">
            The satin black series offers an outstanding surface-protecting dual
            cast film, providing luxurious appeal to your car. This
            high-performance film is resistant to rocks, dirt, scratches, and
            many other paint-destroying factors. For this reason, is widely used
            by racers and hotrodders, who want their vehicles to be safely
            protected from road debris, as well as look shiny and attractive.
            Our satin black vinyl wrap we offer at our vinyl wrapping service in
            Chicago, IL, is quite easy to install. It holds a variety of
            innovative technologies which improves the installation process,
            making it feasible even for amateurs. Any part of your car can be
            coated with the film with little trouble due to micro air drain
            technology reducing the risk of wrinkles or bubbles. However, if
            this is your first installation, we strongly recommend contacting
            our maintenance team. They will come up with useful tips for
            beginners and do their best to explain all the minor details to you.
            Normally, this material is used for the car’s exterior. However, it
            is also possible to find plenty of applications inside your vehicle.
            Be sure to use the satin black vinyl wrapping service to decorate
            your car’s dashboard and other interior details It will add a subtle
            individual professional finish to your interiors.
          </p>
          <h1 className="text-[26px] sm:text-3xl font-bold mt-20 text-start">
            Brushed Black Vinyl Wrap
          </h1>
          <p className="leading-8">
            Many of our clients prefer this type of vinyl wrap for its
            distinctive look and perfect durability. This dual cast film,
            replicating the brushed metal effect, provides the perfect
            concealment for small scratches. That is probably why most of our
            Chicago, IL customers prefer to use it for their interior
            dashboards. It looks fresh and new even after years of active use,
            many say. In addition, it provides the perfect shine of real metal,
            adding a unique modern atmosphere to the car’s interior. The film
            comes in a variety of sizes with a warranty of up to 5 years for
            outdoor use. The most common thickness is 3.5mil. The self-adhesive
            layer is paint-friendly, and is easily repositioned or removed.
          </p>
          <h1 className="text-[26px] sm:text-3xl font-bold mt-20 text-start">
            High Gloss Black Vinyl Wrap
          </h1>
          <p className="leading-8">
            The high gloss black vinyl wrap series offers the maximum gloss
            effect to its owners. The surface of the film is smooth and shiny,
            providing extra brilliance to the vehicle. Many vinyl wrapping
            service customers in Chicago, IL have said that it looked very thin
            while sitting on their car’s surface. However, this doesn’t mean the
            film cannot provide high level of protection. Once applied
            correctly, it is very durable and damage-resistant. Like the rest of
            the vinyl series, this film offers the perfect protection with a
            very high gloss effect. It can be applied to any hard non-porous
            surface such as the hood, spoilers, trunk, roof door handles, side
            mirrors, etc.
          </p>
          <p className="leading-8">
            The installation process involves creating suitable conditions,
            which basically are as follows:
          </p>

          <ul className="list-disc list-inside text-left leading-10">
            <li>Air-tight and dust-protected area.</li>
            <li>The temperature range between +16C and +32C.</li>
            <li>Washed, dried out and degreased surfaces.</li>
            <li>No ammonia substances for washing is to be used.</li>
            <li>Usage of special primers for extremely curved areas.</li>
          </ul>
          <p className="leading-8">
            To achieve the maximum effect, be sure to get all the necessary
            advice from our Chicago, IL expert vinyl wrapping service team. We
            offer 24 hours assistance for our clients and try our best to meet
            your demands, providing renowned brands as well as top-quality
            products, service, and maintenance. We will always come up with the
            best vinyl wrapping solution for your vehicle.
          </p>
        </div>
      </section>
      <section className="min-w-[320px] px-4 py-5 mt-10">
        <img src="car4.png" alt="" />
      </section>
      <section class="min-w-[320px] px-4 py-5 mt-10">
        <div
          class="mx-auto max-w-7xl px-4
           grid grid-cols-1 gap-10
           sm:grid-cols-2
           lg:grid-cols-3
           items-center"
        >
          <div class=" sm:text-left sm:mb-30 lg:pb-10">
            <h1 class="text-3xl lg:text-4xl font-bold text-black">
              Hey there!
            </h1>

            <p class="mt-4 text-gray-600 max-w-md  sm:mx-0">
              Can’t find quite what you are looking for? We can customize
              tinting for any car.
            </p>
          </div>

          <div class="flex justify-center">
            <div
              class="rounded-full bg-gray-100
               w-56 h-56
               sm:w-72 sm:h-72
               lg:w-96 lg:h-96
               flex items-center justify-center overflow-hidden"
            >
              <img
                src="loso.png"
                alt="person"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <div class="lg:text-left sm:w-[120%]  lg:w-[95%]  lg:mt-60 ">
            <p class="text-gray-600 mb-6">
              Speak to us today for a
              <span class="text-blue-600 font-medium">free estimate</span>
              or consultation
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start sm:justify-start   ">
              <button
                class="px-6 py-3 rounded-full
                 bg-blue-600 text-white font-medium
                 hover:bg-blue-700 transition"
              >
                Free estimate
              </button>

              <button
                class="px-6 py-3 rounded-full
                 bg-blue-100 text-blue-700 font-medium
                 hover:bg-blue-200 transition"
              >
                Book appointment
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="min-w-[320px] px-4 py-5 mt-10">
        <div>
          <div>
            <img src="car5.png" alt="" className="w-full" />
          </div>
        </div>
        <div>
          <p className="leading-6">
            UV radiation is dangerous, everyone knows this today. People apply
            sunscreen when they go outdoors in order to protect themselves from
            this radiation. However, your car also needs protection from the
            merciless rays. One of the tools you can use to reduce the damaging
            effects of UV radiation on your vehicle is tinting your car windows.
            High quality Chicago window tinting service that our specialists
            provide won’t affect the visibility, so you will be able to protect
            the insides of your vehicle without increasing the risk of an
            accident.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
