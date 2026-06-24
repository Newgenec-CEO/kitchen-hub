import { useState } from "react";
import { BRAND } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

type FormState = {
  name: string;
  email: string;
  guests: string;
  date: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  guests: "",
  date: "",
  message: "",
};

const CONTACTS = [
  { label: "Email", value: BRAND.email },
  { label: "Телефон", value: BRAND.phone },
  { label: "Instagram", value: BRAND.instagram },
] as const;

const FORM_FIELDS = [
  { id: "name" as const, label: "Ваше имя", type: "text", placeholder: "Наташа Иванова", required: true },
  { id: "email" as const, label: "Email", type: "email", placeholder: "natasha@example.com", required: true },
  { id: "guests" as const, label: "Количество гостей", type: "number", placeholder: "6", required: true },
  { id: "date" as const, label: "Предпочтительная дата", type: "date", placeholder: "", required: false },
] as const;

export function Booking() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function updateField(id: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  return (
    <section id="reserve" className="px-8 py-24 md:px-16 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionLabel className="mb-6">Забронируйте стол дома</SectionLabel>
          <SectionHeading className="mb-8 text-[clamp(2rem,4vw,3rem)]">
            Забронируйте вечер
            <br />
            <em className="font-normal text-accent italic">с {BRAND.name}.</em>
          </SectionHeading>
          <p className="mb-12 max-w-[420px] leading-relaxed font-light text-muted-foreground">
            Мы принимаем ограниченное число частных ужинов каждый месяц.
            Напишите нам — ответим лично в течение одного рабочего дня.
          </p>

          <div className="flex flex-col gap-5">
            {CONTACTS.map((contact) => (
              <div key={contact.label} className="flex items-center gap-6">
                <span className="w-20 shrink-0 text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                  {contact.label}
                </span>
                <span className="border-b border-foreground/10 text-sm text-secondary-foreground">
                  {contact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="flex h-full flex-col justify-center py-12">
              <div className="mb-8 flex h-12 w-12 items-center justify-center border border-primary">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path
                    d="M4 10l4 4 8-8"
                    stroke="currentColor"
                    className="text-accent"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mb-3 font-serif text-[1.6rem] font-normal text-foreground">
                Заявка получена.
              </h3>
              <p className="leading-relaxed font-light text-muted-foreground">
                Спасибо, {form.name.split(" ")[0] || "дорогой гость"}. Мы
                свяжемся с вами в течение одного рабочего дня, чтобы начать
                планировать ваш вечер.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {FORM_FIELDS.map(({ id, label, type, placeholder, required }) => (
                <div key={id} className="flex flex-col gap-2">
                  <label
                    htmlFor={id}
                    className="text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    {label}
                  </label>
                  <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={form[id]}
                    onChange={(e) => updateField(id, e.target.value)}
                    required={required}
                    className="w-full border-b border-foreground/18 bg-transparent py-3 text-sm font-light text-foreground outline-none transition-colors duration-200 focus:border-accent/70"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  Особые пожелания или повод
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Годовщина, диетические требования, любимые блюда..."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full resize-none border-b border-foreground/18 bg-transparent py-3 text-sm font-light text-foreground outline-none transition-colors duration-200 focus:border-accent/70"
                />
              </div>

              <button
                type="submit"
                className="mt-4 w-full bg-primary py-4 text-sm uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}