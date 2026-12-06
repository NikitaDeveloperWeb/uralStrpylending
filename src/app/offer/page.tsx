export default function OfferPage() {
  return (
    <div className="min-h-screen bg-dark-surface text-foreground py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-light mb-12">Публичная оферта</h1>

        <div className="space-y-8 text-foreground font-light">
          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">1. Общие положения</h2>
            <p className="text-base leading-relaxed mb-4">
              Настоящая публичная оферта (далее — Оферта) определяет условия оказания услуг по проектированию,
              изготовлению и монтажу бань, каркасных домов, хозблоков и веранд (далее — Услуги).
            </p>
            <p className="text-base leading-relaxed mb-4">
              Оператор: ООО «УралСтройДерево», ИНН 7415109022, ОГРН 1227400046797, КПП 741501001,
              адрес: г. Златоуст, Челябинская обл., пр. Мира, 20-г (далее — Исполнитель).
            </p>
            <p className="text-base leading-relaxed">
              Размещение информации на сайте УралСтройДерево (uralstroyderevo.ru) является публичной офертой
              в соответствии со ст. 437 Гражданского кодекса РФ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">2. Предмет оферты</h2>
            <p className="text-base leading-relaxed mb-4">
              Исполнитель обязуется оказать Заказчику услуги по проектированию, изготовлению и монтажу деревянных
              строений (бани, каркасные дома, хозблоки, веранды), а Заказчик обязуется принять и оплатить эти услуги
              на условиях, указанных в настоящей Оферте.
            </p>
            <p className="text-base leading-relaxed">
              Исполнитель осуществляет деятельность в соответствии с законодательством РФ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">3. Порядок заключения договора</h2>
            <p className="text-base leading-relaxed mb-4">
              Договор считается заключённым с момента получения Исполнителем заявки от Заказчика через форму
              на сайте, по телефону или электронной почте, и подтверждения Исполнителем принятия заявки.
            </p>
            <p className="text-base leading-relaxed mb-4">
              Акцептом оферты (подтверждением договора) является:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Оплата предварительного заказа (аванс)</li>
              <li>Подписание акта приёмки-передачи работ</li>
              <li>Начало работ после устного или письменного подтверждения</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">4. Стоимость и порядок оплаты</h2>
            <p className="text-base leading-relaxed mb-4">
              Стоимость Услуг определяется индивидуально для каждого проекта на основании технического задания,
              выбранных материалов и сложности работ, и указывается на сайте или в коммерческом предложении.
            </p>
            <p className="text-base leading-relaxed mb-4">
              Оплата производится в следующем порядке:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Предоплата 50% от стоимости проекта в счёт заключения договора</li>
              <li>Окончательный расчёт после завершения работ и подписания акта приёмки-передачи</li>
            </ul>
            <p className="text-base leading-relaxed mt-4">
              Оплата возможна наличными, банковским переводом или картой в соответствии с действующим тарифом.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">5. Сроки выполнения работ</h2>
            <p className="text-base leading-relaxed mb-4">
              Сроки выполнения работ указываются в договоре и зависят от:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Сложности проекта и его площади</li>
              <li>Выбранных материалов и комплектации</li>
              <li>Погодных условий и сезона</li>
              <li>Доступности строительной площадки</li>
            </ul>
            <p className="text-base leading-relaxed mt-4">
              Точные сроки фиксируются в договоре после согласования технического задания.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">6. Гарантия</h2>
            <p className="text-base leading-relaxed mb-4">
              Исполнитель предоставляет гарантию на все выполненные работы и используемые материалы сроком
              на 10 (десять) лет с момента подписания акта приёмки-передачи.
            </p>
            <p className="text-base leading-relaxed">
              Гарантия не распространяется на естественный износ материалов и повреждения, вызванные:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Нарушением эксплуатационных требований</li>
              <li>Природными явлениями (наводнения, ураганы, лесные пожары)</li>
              <li>Действиями третьих лиц или форс-мажорными обстоятельствами</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">7. Возврат средств</h2>
            <p className="text-base leading-relaxed mb-4">
              В случае отказа Заказчика от Услуг до начала работ, предоплата возвращается в полном объёме
              в течение 30 (тридцати) календарных дней.
            </p>
            <p className="text-base leading-relaxed mb-4">
              При отказе после начала работ — удерживаются фактически понесённые расходы, подтверждённые
              документами (материалы, транспортные расходы и т.д.).
            </p>
            <p className="text-base leading-relaxed">
              Возврат средств осуществляется банковским переводом на счёт Заказчика в течение 10 (десяти)
              рабочих дней с момента подачи письменного заявления.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">8. Ответственность сторон</h2>
            <p className="text-base leading-relaxed mb-4">
              Исполнитель обязуется выполнить работы в срок и с надлежащим качеством. За неисполнение
              или ненадлежащее исполнение обязательств Исполнитель несёт ответственность в соответствии
              с действующим законодательством РФ.
            </p>
            <p className="text-base leading-relaxed">
              Заказчик обязуется предоставить доступ к строительной площадке и принять выполненные работы
              в установленный срок.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">9. Разрешение споров</h2>
            <p className="text-base leading-relaxed mb-4">
              Все споры и разногласия разрешаются путём переговоров. При недостижении согласия споры
              подлежат рассмотрению в суде по месту нахождения Исполнителя в соответствии
              с законодательством РФ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent">10. Контактная информация</h2>
            <p className="text-base leading-relaxed">
              <strong>Исполнитель:</strong> ООО «УралСтройДерево»<br />
              <strong>Адрес:</strong> г. Златоуст, Челябинская обл., пр. Мира, 20-г<br />
              <strong>ИНН:</strong> 7415109022<br />
              <strong>ОГРН:</strong> 1227400046797<br />
              <strong>КПП:</strong> 741501001<br />
              <strong>Телефон:</strong> +7 (951) 434-77-44<br />
              <strong>Email:</strong> uralstroyderevo@gmail.com<br />
              <strong>Сайт:</strong> uralstroyderevo.ru
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
