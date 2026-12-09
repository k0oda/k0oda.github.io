import "@/lib/i18n";

import { useTranslation } from "react-i18next";

import { FaGithub, FaStackOverflow, FaTelegramPlane, FaLinkedinIn, FaFileDownload } from "react-icons/fa";

import BoxReveal from "@/components/ui/box-reveal";
import { FlipWords } from "@/components/ui/flip-words";
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { FadeBackground } from "../ui/fade-background";

const REVEAL_COLOR = "hsl(var(--muted-foreground))";

export function Hero() {
  const { t, i18n } = useTranslation();

  const cv = i18n.language === "ru" ? "cv-ru.pdf" : "cv-en.pdf";

  return (
    <>
      <div className="relative select-none container w-full min-h-screen place-content-center">
        <div className="relative isolate flex w-fit flex-col justify-items-start items-left">
          <FadeBackground />
          <div className="relative flex flex-col justify-items-start items-left ">
            <BoxReveal boxColor={REVEAL_COLOR} duration={0.5}>
              <h2 className="text-2xl">
                {t("hi")} <span className='wave-animation'>👋</span>
              </h2>
            </BoxReveal>
            <TooltipProvider>
              <Tooltip>
                <BoxReveal boxColor={REVEAL_COLOR} duration={0.5}>
                  <TooltipTrigger>
                    <p className="text-4xl md:text-6xl text-left font-semibold">
                      {t("im")}<span className="text-muted-foreground">.</span>
                    </p>
                  </TooltipTrigger>
                </BoxReveal>
                <TooltipContent className="bg-accent text-accent-foreground select-none">
                  a.k.a. <span className="text-muted-foreground font-bold">@k0oda</span>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <BoxReveal boxColor={REVEAL_COLOR} duration={0.5}>
              <div className="text-2xl md:text-4xl flex items-center mt-2">
                <FlipWords
                  className="pl-0 font-bold text-muted-foreground dark:text-muted-foreground"
                  words={["Python", "Django", "Backend", "Software", "Blockchain"]}
                />
                <p>{t("developer")}</p>
              </div>
            </BoxReveal>

            <div className='mt-10'>
              <BoxReveal boxColor={REVEAL_COLOR} duration={0.5}>
                <div className="flex items-center content-center space-x-1">
                  <Button asChild variant="ghost">
                    <a className='h-auto w-auto' href="https://github.com/k0oda" target='_blank'><FaGithub /></a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a className='h-auto w-auto' href="https://t.me/dak0oda" target='_blank'><FaTelegramPlane /></a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a className='h-auto w-auto' href="https://www.linkedin.com/in/k0oda/" target='_blank'><FaLinkedinIn /></a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a className='h-auto w-auto' href="https://stackoverflow.com/users/10961991/k0oda" target='_blank'><FaStackOverflow /></a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a className='h-auto w-auto' href={cv} target="_blank">{t("cv")} <FaFileDownload /></a>
                  </Button>
                </div>
              </BoxReveal>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero;
