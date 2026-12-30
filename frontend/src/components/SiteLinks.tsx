import { ArrowUpRight, BookOpen } from "lucide-react";
import logo from "@/assets/ddns-go.svg?inline";
import { useI18n } from "@/lib/i18n";
import { docs, website } from "@/lib/website";

export function SiteLinks() {
  const { lang, t } = useI18n();
  return (
    <div className="col-span-2 flex items-center justify-between lg:contents">
      <a
        href={website(lang)}
        target="_blank"
        rel="noreferrer"
        className="flex shrink-0 items-center gap-2 rounded-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
      >
        <img src={logo} alt="" className="h-8 w-8 rounded-lg bg-[#060c16] p-1 dark:bg-transparent dark:p-0" />
        <span className="text-sm sm:text-base">DDNS-GO</span>
        <span className="inline-flex items-center gap-0.5 text-xs font-medium text-primary">
          {t("Website")}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </a>
      <a
        href={docs(lang)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-8 items-center justify-self-end gap-1.5 whitespace-nowrap rounded-md text-xs font-medium text-muted-foreground hover:text-primary sm:text-sm lg:order-1 lg:ml-3"
      >
        <BookOpen className="h-4 w-4" />
        {t("Docs")}
      </a>
    </div>
  );
}
