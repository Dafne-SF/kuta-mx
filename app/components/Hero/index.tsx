import { useTranslations } from "next-intl";
import "./styles.sass";
import Button from "../Button";
import Image from "next/image";
import leftArrow from "../../../assets/down-left-arrow.png";
import rightArrow from "../../../assets/down-right-arrow.png";
import heroPets from "../../../assets/hero-pets-outline.png";
import Cards from "./cards";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <>
      <section className="md:pt-10 md:px-10 sm:pt-[30px] sm:px-[30px] flex flex-col gap-10 relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-10 sm:gap-0">
          <div className="flex flex-col gap-6 items-center sm:items-start sm:w-3/4 md:w-3/5">
            <div className="flex flex-col gap-1">
              <h4 className="text-purple font-extrabold uppercase inter text-center sm:text-start">
                Kuta
              </h4>
              <h3
                className="uppercase font-bold text-5xl text-white kulim text-center sm:text-start
                  sm:text-5xl
                  md:text-6xl lg:text-7xl"
              >
                {t("sloganP1")}{" "}
                <span className="text-purple">{t("sloganP2")}</span>
              </h3>
            </div>
            <p className="text-white font-medium text-base inter w-3/4 text-center sm:text-start">
              {t("heroText")}
            </p>
            <Button
              title={t("adoptToday")}
              variant="filled"
              link="/adopciones"
            />
          </div>
          <Image
            src={heroPets}
            width={503}
            height={567}
            alt="pets"
            className="h-[347px] w-[316px] md:w-[400px] lg:w-[500px] md:h-auto sm:-ml-19"
            // style={{ height: "30px", width: "auto" }}
          />
        </div>
      </section>
    </>
  );
}
