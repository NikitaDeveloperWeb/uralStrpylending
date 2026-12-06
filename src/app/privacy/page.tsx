export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-dark-surface text-foreground py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-light mb-12">Политика конфиденциальности</h1>

        <div className="space-y-8 text-foreground font-light">
          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="general">1. Общие положения</h2>
            <p className="text-base leading-relaxed mb-4">
              Настоящая Политика конфиденциальности действует в отношении персональных данных пользователей сайта
              ООО «УралСтройДерево» (далее — Сайт), расположенного по адресу: <strong>uralstroyderevo.ru</strong>.
            </p>
            <p className="text-base leading-relaxed">
              Оператор обрабатывает персональные данные законно и справедливо, в соответствии с Федеральным законом
              от 27.07.2006 № 152-ФЗ «О персональных данных» и иными нормативно-правовыми актами РФ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="data">2. Какие данные собираются</h2>
            <p className="text-base leading-relaxed mb-4">
              При использовании Сайта могут собираться следующие персональные данные:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Имя (при заполнении формы обратной связи)</li>
              <li>Номер телефона (при заполнении формы обратной связи)</li>
              <li>Адрес электронной почты (при заполнении формы обратной связи)</li>
              <li>Сообщение (при заполнении формы обратной связи)</li>
              <li>Технические данные: IP-адрес, информация о браузере и устройстве</li>
              <li>Файлы cookie (в соответствии с разделом 7 настоящей Политики)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="purposes">3. Цели обработки данных</h2>
            <p className="text-base leading-relaxed mb-4">
              Персональные данные обрабатываются исключительно в следующих целях:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Обработка заявок и запросов пользователей</li>
              <li>Связь с пользователем для уточнения деталей заказа</li>
              <li>Предоставление информации о продуктах и услугах</li>
              <li>Улучшение качества обслуживания и функциональности сайта</li>
              <li>Анализ поведения пользователей на сайте (с использованием cookie)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="legal">4. Правовые основания обработки</h2>
            <p className="text-base leading-relaxed mb-4">
              Оператор обрабатывает персональные данные на следующих правовых основаниях:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li><strong>Ст. 6 ч. 1 п. 1 152-ФЗ</strong> — обработка с согласия субъекта персональных данных</li>
              <li><strong>Ст. 6 ч. 1 п. 8 152-ФЗ</strong> — обработка для целей, осуществляемых оператором в общественных интересах</li>
              <li><strong>Ст. 437 ГК РФ</strong> — обработка данных для заключения договора на публичных условиях</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="storage">5. Хранение и защита данных</h2>
            <p className="text-base leading-relaxed mb-4">
              <strong>Срок хранения:</strong> Персональные данные хранятся в течение срока действия согласия пользователя,
              либо в течение 30 (тридцати) дней с момента прекращения взаимодействия с Сайтом, если иное не предусмотрено
              действующим законодательством РФ.
            </p>
            <p className="text-base leading-relaxed mb-4">
              <strong>Место хранения:</strong> Персональные данные пользователей хранятся на серверах, расположенных
              на территории Российской Федерации, в соответствии с требованиями ч. 2 ст. 18 152-ФЗ.
            </p>
            <p className="text-base leading-relaxed">
              Оператор принимает необходимые и достаточные организационные и технические меры для защиты
              персональных данных от неправомерного или случайного доступа, уничтожения, изменения, блокирования,
              копирования, распространения, а также от иных неправомерных действий с ними:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Шифрование передачи данных по протоколам HTTPS/SSL</li>
              <li>Защита от несанкционированного доступа с помощью паролей и firewall</li>
              <li>Регулярный аудит мер защиты персональных данных</li>
              <li>Ограничение доступа к персональным данным уполномоченных лиц</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="rights">6. Права пользователя</h2>
            <p className="text-base leading-relaxed mb-4">
              Пользователь имеет право:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Получать информацию об обработке своих персональных данных</li>
              <li>Требовать уточнения, блокирования или уничтожения персональных данных</li>
              <li>Отозвать согласие на обработку персональных данных, направив запрос оператору</li>
              <li>Обжаловать действия или бездействие оператора в Роскомнадзоре</li>
              <li>Требовать прекращения обработки персональных данных</li>
            </ul>
            <p className="text-base leading-relaxed mt-4">
              Для реализации своих прав пользователь должен направить запрос на email: <strong>uralstroyderevo@gmail.com</strong>
              или по телефону: <strong>+7 (951) 434-77-44</strong>. Запрос должен содержать ФИО, адрес электронной почты
              или номер телефона, а также данные, обработку которых пользователь оспаривает.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="cookies">7. Файлы Cookie</h2>
            <p className="text-base leading-relaxed mb-4">
              Сайт использует файлы cookie — небольшие текстовые файлы, которые хранятся на вашем устройстве при посещении сайта.
            </p>
            <p className="text-base leading-relaxed mb-4">
              <strong>Какие cookie используются:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li><strong>Необходимые cookie:</strong> обеспечивают базовую функциональность сайта (например, сохранение вашего согласия)</li>
              <li><strong>Аналитические cookie:</strong> помогают понять, как посетители взаимодействуют с сайтом (Google Analytics, Яндекс.Метрика)</li>
              <li><strong>Функциональные cookie:</strong> запоминают ваши предпочтения (язык, регион)</li>
            </ul>
            <p className="text-base leading-relaxed mt-4">
              Вы можете управлять настройками cookie в своём браузере или использовать кнопку «Настроить» в cookie-баннере.
              Отключение cookie может повлиять на функциональность сайта.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="third-party">8. Передача данных третьим лицам</h2>
            <p className="text-base leading-relaxed mb-4">
              Оператор не передаёт персональные данные пользователей третьим лицам, за исключением случаев:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Предоставление данных операторам связи для отправки SMS-уведомлений (с согласия пользователя)</li>
              <li>Передача данных почтовым операторам для отправки email-сообщений (с согласия пользователя)</li>
              <li>Передача данных в соответствии с запросами судов, правоохранительных органов и иных государственных органов</li>
              <li>Передача данных аналитическим системам (Яндекс.Метрика, Google Analytics) для улучшения работы сайта</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="contact">9. Контактная информация</h2>
            <p className="text-base leading-relaxed mb-4">
              По всем вопросам, связанным с обработкой персональных данных, вы можете обратиться:
            </p>
            <p className="text-base leading-relaxed">
              <strong>Оператор:</strong> ООО «УралСтройДерево»<br />
              <strong>ИНН:</strong> 7415109022<br />
              <strong>ОГРН:</strong> 1227400046797<br />
              <strong>Адрес:</strong> г. Златоуст, Челябинская обл., пр. Мира, 20-г<br />
              <strong>Телефон:</strong> +7 (951) 434-77-44<br />
              <strong>Email:</strong> uralstroyderevo@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-light mb-4 text-accent" id="changes">10. Изменение политики</h2>
            <p className="text-base leading-relaxed">
              Оператор вправе вносить изменения в настоящую Политику конфиденциальности. Новая версия Политики
              вступает в силу с момента её размещения на Сайте, если иное не предусмотрено новой редакцией.
              Действующая версия всегда доступна по адресу: <strong>uralstroyderevo.ru/privacy</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
