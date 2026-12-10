import React from "react";
import { DynamicTitle } from "../DynamicTitle/dynamicTitle";
import { useTranslations } from "next-intl";
import StepCards from "./stepCards";

interface StepsProps {
  variant?: "full" | "condensed";
}

export default function Steps({ variant = "full" }: StepsProps) {
  const t = useTranslations("AdoptionSteps");
  return (
    <section className="px-5 py-10 sm:px-7 sm:py-7 md:px-12 md:py-10 relative flex flex-col gap-5 justify-center max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-3 items-center">
        <DynamicTitle
          namespace={"AdoptionSteps"}
          translationKey={"title"}
          overrideColor={"text-yellow"}
        />
        <p className="font-inter text-slate-800 max-w-xl text-center">
          {t("description")}
        </p>
      </div>
      <StepCards />
    </section>
  );
}
