import { useTranslations } from "next-intl";
import React from "react";
import step1Illustration from "../../../assets/step-1.png";
import step2Illustration from "../../../assets/step-2.png";
import step3Illustration from "../../../assets/step-3.png";
import step4Illustration from "../../../assets/step-4.png";
import Image from "next/image";
import Button from "../Button";

export default function StepCards() {
  const t = useTranslations("AdoptionSteps");

  const steps = [
    {
      title: t("stepOne.title"),
      description: t("stepOne.description"),
      color: "bg-yellow",
      linkText: t("stepOne.button"),
      link: t("stepOne.link"),
      image: step1Illustration,
    },
    {
      title: t("stepTwo.title"),
      description: t("stepTwo.description"),
      color: "bg-blue",
      linkText: t("stepTwo.button"),
      link: t("stepTwo.link"),
      image: step2Illustration,
    },
    {
      title: t("stepThree.title"),
      description: t("stepThree.description"),
      color: "bg-purple",
      linkText: t("stepThree.button"),
      link: t("stepThree.link"),
      image: step3Illustration,
    },
    {
      title: t("stepFour.title"),
      description: t("stepFour.description"),
      color: "bg-[#FA90A5]",
      linkText: t("stepFour.button"),
      link: t("stepFour.link"),
      image: step4Illustration,
    },
  ];

  return (
    <div className="md:grid md:grid-cols-2 lg:flex lg:flex-row gap-5">
      {steps.map((step, index) => {
        return (
          <div
            key={index}
            className="flex flex-col gap-5 p-3 rounded-xl shadow-lg flex-1"
          >
            <div
              className={`flex items-center justify-center rounded-lg aspect-square ${step.color}`}
            >
              <Image
                src={step.image}
                alt="step illustration"
                width={21}
                height={16}
                className="shrink-0"
                style={{ width: "auto" }}
              />
            </div>
            <div className="flex flex-col gap-10 min-h-[200px] justify-between">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-row gap-3 items-center">
                  <div
                    className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${step.color}`}
                  >
                    <h3 className="font-caveat text-3xl pr-1 text-white">
                      {index + 1}
                    </h3>
                  </div>
                  <h3 className="font-kulim font-semibold text-slate-800 text-lg">
                    {step.title}
                  </h3>
                </div>
                <p className="font-inter text-slate-800">{step.description}</p>
              </div>
              <Button
                variant="blueLink"
                title={step.linkText}
                link={step.link}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
