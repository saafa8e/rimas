export default function SizeGuide() {
  const ringSizes = [
    { fr: '46', us: '3.5', diameter: '14.6mm', circ: '46mm' },
    { fr: '48', us: '4.5', diameter: '15.3mm', circ: '48mm' },
    { fr: '50', us: '5.5', diameter: '15.9mm', circ: '50mm' },
    { fr: '52', us: '6', diameter: '16.5mm', circ: '52mm' },
    { fr: '54', us: '7', diameter: '17.2mm', circ: '54mm' },
    { fr: '56', us: '7.5', diameter: '17.8mm', circ: '56mm' },
    { fr: '58', us: '8.5', diameter: '18.5mm', circ: '58mm' },
    { fr: '60', us: '9', diameter: '19.1mm', circ: '60mm' },
  ];

  const necklaceLengths = [
    { name: 'Ras du cou / Choker', length: '35-40 cm', desc: 'Se porte ajusté autour du cou. Idéal pour un look tendance et moderne.' },
    { name: 'Princesse', length: '42-45 cm', desc: 'La longueur la plus classique. Se porte au niveau de la clavicule, parfaite pour le quotidien.' },
    { name: 'Matinée', length: '50-55 cm', desc: 'Tombe entre la clavicule et la poitrine. Élégante pour les tenues décolletées.' },
    { name: 'Sautoir', length: '60-90 cm', desc: 'Long collier qui tombe sous la poitrine. Parfait pour superposer ou porter en double.' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Guide Pratique</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Guide des Tailles</h1>
        <p className="text-warm-gray max-w-lg mx-auto">
          Trouvez la taille parfaite pour vos bijoux grâce à nos guides détaillés.
        </p>
      </div>

      {/* Ring Size Guide */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-6 flex items-center gap-3">
          💍 Guide des tailles de bagues
        </h2>

        <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8 mb-6">
          <h3 className="font-semibold text-charcoal mb-4">Comment mesurer votre taille de bague ?</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-gold-600 mb-2">Méthode 1 : Avec un bijou existant</p>
              <ol className="text-sm text-warm-gray space-y-2 list-decimal list-inside">
                <li>Prenez une bague qui vous va bien</li>
                <li>Mesurez le diamètre intérieur en millimètres</li>
                <li>Comparez avec le tableau ci-dessous</li>
              </ol>
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-600 mb-2">Méthode 2 : Avec une ficelle</p>
              <ol className="text-sm text-warm-gray space-y-2 list-decimal list-inside">
                <li>Enroulez une ficelle autour de votre doigt</li>
                <li>Marquez le point de rencontre</li>
                <li>Mesurez la longueur en mm (= circonférence)</li>
                <li>Trouvez votre taille dans le tableau</li>
              </ol>
            </div>
          </div>
          <div className="mt-4 p-3 bg-gold-50 rounded-xl text-xs text-warm-gray">
            💡 <strong>Conseil :</strong> Mesurez en fin de journée quand vos doigts sont légèrement gonflés. En cas de doute entre deux tailles, choisissez la plus grande.
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl border border-gold-100 overflow-hidden">
            <thead>
              <tr className="bg-gold-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gold-700 uppercase tracking-wider">Taille FR</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gold-700 uppercase tracking-wider">Taille US</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gold-700 uppercase tracking-wider">Diamètre</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gold-700 uppercase tracking-wider">Circonférence</th>
              </tr>
            </thead>
            <tbody>
              {ringSizes.map((size, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-cream'}>
                  <td className="px-4 py-3 text-sm font-medium">{size.fr}</td>
                  <td className="px-4 py-3 text-sm text-warm-gray">{size.us}</td>
                  <td className="px-4 py-3 text-sm text-warm-gray">{size.diameter}</td>
                  <td className="px-4 py-3 text-sm text-warm-gray">{size.circ}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Necklace Guide */}
      <section className="mb-16">
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-6 flex items-center gap-3">
          📿 Guide des longueurs de colliers
        </h2>

        <div className="space-y-4">
          {necklaceLengths.map((nl, i) => (
            <div key={i} className="bg-white rounded-xl border border-gold-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-shrink-0 w-24">
                <span className="text-2xl font-bold text-gold-500">{nl.length}</span>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal">{nl.name}</h3>
                <p className="text-sm text-warm-gray mt-1">{nl.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bracelet Guide */}
      <section>
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-6 flex items-center gap-3">
          ⌚ Guide des tailles de bracelets
        </h2>

        <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
          <h3 className="font-semibold text-charcoal mb-4">Comment mesurer votre poignet ?</h3>
          <ol className="text-sm text-warm-gray space-y-3 list-decimal list-inside mb-6">
            <li>Enroulez un mètre ruban (ou une ficelle) autour de votre poignet, juste au-dessus de l'os.</li>
            <li>Notez la mesure en centimètres.</li>
            <li>Ajoutez 1 à 2 cm pour un port confortable.</li>
          </ol>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-gold-50 rounded-xl p-4 text-center">
              <p className="font-semibold text-charcoal text-sm">Petit poignet</p>
              <p className="text-gold-600 text-lg font-bold">14-16 cm</p>
            </div>
            <div className="bg-gold-50 rounded-xl p-4 text-center">
              <p className="font-semibold text-charcoal text-sm">Poignet moyen</p>
              <p className="text-gold-600 text-lg font-bold">16-18 cm</p>
            </div>
            <div className="bg-gold-50 rounded-xl p-4 text-center">
              <p className="font-semibold text-charcoal text-sm">Grand poignet</p>
              <p className="text-gold-600 text-lg font-bold">18-20 cm</p>
            </div>
          </div>

          <div className="mt-6 p-3 bg-gold-50 rounded-xl text-xs text-warm-gray">
            💡 <strong>Nos bracelets</strong> disposent tous d'une chaîne d'extension de 3 à 5 cm pour s'adapter à toutes les tailles.
          </div>
        </div>
      </section>
    </div>
  );
}
