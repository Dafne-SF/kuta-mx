import { useTranslations } from "next-intl";
import { DynamicTitle } from "../DynamicTitle/dynamicTitle";
import Image from "next/image";
import mexicoGraphic from "@/assets/mexico-graphic.png";
import Link from "next/link";

interface StatisticsProps {
  petCount: number;
}

export default function Statistics({ petCount }: StatisticsProps) {
  const t = useTranslations("Statistics");

  const stats = [
    {
      number: "20M",
      desc: t("strays"),
      color: "#f2eeff",
      border: false,
    },
    {
      number: "500k",
      desc: t("petsYear"),
      color: "#fff3e2",
      border: false,
    },
    {
      number: "1,370",
      desc: t("petsDay"),
      color: "#e2f7ff",
      border: false,
    },
    {
      number: petCount,
      desc: t("petsClick"),
      color: "#ffffff",
      border: true,
    },
  ];

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex flex-col gap-10 md:flex-1">
          <div className="flex flex-col gap-6 ">
            <DynamicTitle
              namespace={"Statistics"}
              translationKey={"statisticsTitle"}
            />
            <p
              className="inter text-base text-slate-800 font-regular"
              style={{ whiteSpace: "pre-line" }}
              dangerouslySetInnerHTML={{
                __html: t("statisticsText").replace(/\n/g, "<br/><br/>"),
              }}
            ></p>
          </div>
          <div className="flex flex-col gap-6 sm:grid sm:grid-cols-2">
            {stats.map((item, index) => (
              <div
                key={index}
                className={`rounded-lg p-5 flex-1 flex items-center justify-center flex-col ${item.border ? "border-[3px] border-lightPurple drop-shadow-md" : ""}`}
                style={{ backgroundColor: item.color }}
              >
                <p className="kulim text-[40px] text-slate-800">
                  {item.number}
                </p>
                <p className="inter text-md text-slate-800 text-center">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col lg:flex-col md:flex-col-reverse gap-5 md:flex-1 md:items-center lg:items-start md:justify-between">
          <Image src={mexicoGraphic} alt={"Map of Mexico"} />
          <div className="flex flex-row gap-3 items-start w-1/2 sm:absolute sm:top-0 sm:right-0 sm:w-1/4">
            <div className="pt-1">
              <div className="w-3 h-3 bg-[#f6f0ce] rounded-full border border-1 border-[#c98c21]"></div>
            </div>
            <p className="text-center inter text-sm text-slate-800 sm:text-start">
              {t("mapKey")}
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end md:w-full">
            <p className="text-slate-800 inter text-sm text-center md:text-start">
              {t("stats")}
            </p>
            <p className="text-slate-800 inter text-sm font-bold inter text-center md:text-start">
              {t("dailyRate")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
