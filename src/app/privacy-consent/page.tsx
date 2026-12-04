export default function PrivacyConsentPage() {
  return (
    <div className="min-h-screen bg-dark-surface text-foreground py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-light mb-4">
          Согласие на обработку персональных данных
        </h1>
        <p className="text-sm text-[#6a7484] mb-12">
          Редакция от 12 октября 2026 года
        </p>

        <div className="space-y-8 text-[#d8dce4] font-light">
          <section>
            <p className="text-base leading-relaxed mb-4">
              Ставя отдельную отметку в форме и отправляя заявку на сайте
              «СБК МОДУЛЬ», я свободно, своей волей и в своём интересе даю
              согласие оператору — ИП Равинскому Андрею Николаевичу (ИНН
              531312758490, ОГРНИП 323530000004621) — на обработку
              персональных данных, указанных мной в этой заявке.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">
              Какие данные и для чего
            </h2>
            <p className="text-base leading-relaxed">
              Согласие распространяется на имя, номер телефона, адрес
              электронной почты (если указан), сведения о выбранном
              изделии, варианте, количестве и месте доставки, комментарии,
              а также данные в приложенном мной файле. Цель обработки —
              принять заявку, связаться со мной, уточнить запрос и
              подготовить ответ или коммерческое предложение.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">
              Действия с данными
            </h2>
            <p className="text-base leading-relaxed">
              Разрешаю сбор, запись, систематизацию, накопление, хранение,
              уточнение, извлечение, использование, передачу для обработки
              лицам, обеспечивающим работу сайта и обработку заявки,
              блокирование, удаление и уничтожение данных с использованием
              средств автоматизации и без них, в объёме, необходимом для
              указанной цели.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">
              Срок действия и отзыв
            </h2>
            <p className="text-base leading-relaxed">
              Согласие действует до достижения цели обработки либо до его
              отзыва, если дальнейшее хранение или обработка не требуются
              по закону или для защиты прав оператора. Я могу отозвать
              согласие, направив обращение на{" "}
              <a
                href="mailto:sbk-modul@yandex.ru"
                className="text-accent underline hover:text-accent-light"
              >
                sbk-modul@yandex.ru
              </a>{" "}
              или позвонив по номеру{" "}
              <a
                href="tel:+79116358855"
                className="text-accent underline hover:text-accent-light"
              >
                +7 (911) 635-88-55
              </a>.
              Отзыв может сделать невозможным дальнейшее рассмотрение
              заявки.
            </p>
          </section>

          <section>
            <p className="text-xs text-[#6a7484]">
              Согласие не распространяется на рекламные и информационные
              рассылки. Их отправка требует отдельного основания и отдельного
              выбора пользователя.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
