import React from 'react';

const TeamSection = () => {
    return (
        <section className="bg-background-light dark:bg-background-dark py-24 px-4 sm:px-10 lg:px-40 animate-fade-up">
            <div className="mx-auto w-full max-w-[960px] flex flex-col gap-16">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-4">Tim Ahli Kami</h2>
                    <p className="text-gray-600 dark:text-gray-300">Orang-orang hebat di balik kode yang luar biasa. Kami adalah tim insinyur, desainer, dan pemikir strategis.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { name: "Budi Santoso", role: "CEO & Founder", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCguyUOLeb9_nykIUmzHgYwCn3BPAJHpfVvmbsnvidpRZwZkrQFaxP0FdguhrrEDXd8-eiXrST7MWeNjMvZE-S2KcBA97IVB15aOFSuQQyocjzY-OirmUJ3P-zWtueS_PlDQQxMB0DRXA4yM08pbwODD96cKAO0oyGk-fim7u6sNCJCNEjCmqTWuUAlQrVdRf3a3QXJhC9OnHLy2rZcliAIg4E5NGDXieAZwZlMi5KN3umgVHhfG2IKI9MX79GZVh_Malkkiifz0jU" },
                        { name: "Siti Aminah", role: "Lead Developer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCI0yNhDQZRnJqm5xBTngagazoUfJLPYBnQLxIiDhCBSQeSjwbCSP5USMEhhY5T8XctQwGsd6DOvT9fq_gPfWIzqVEumHmZG_qg6a9bQVVer2y3e_Zzm8Vd0kxKaRwMllH1eLPOAXRxsLb3LsrNg_d1xqESbZntkfUjj5r3CoiZI9x3OdoSHDuS9zwSxR4Z7LafnILxUiyanmN66YPlHMjAZKOUHjQUEbxdeQ42JDq-71CdaxeS4cU8I2pO1tSS4-9E1CtEB_yvBo0" },
                        { name: "Andi Pratama", role: "UI/UX Designer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGNAHI54KXDSN2wJzEF3nbC0IwIbbCnd7h62HaZpvCTgNvaNri28EGjKFuH5hiSogzXgs1XN-H7xeaK27MAbNbFUF3CzfM6EfcgQLiGDgapd4hWassSoLbAsMqRgKAzBOga9-isXbmNXRubwQDU-ZoFe1DPzqtwroIoeJY32K7PgABtlwpAqPq9db2rzV1YYGIMKawRcdWgPFFleShkbSKammFioZA6MDodSMiF45F2pCWL6LuZ2OZO59EWjPEC-15Azw6ItZGsaE" },
                        { name: "Reza Kurniawan", role: "Backend Engineer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDD1KKfNLlDUUR3xpnbJ2LAyMkG_RpZ0voOPWIRHM10gPoTaQzbzHnbKpyokldaQq9xG6hFmlv0Jwq1KfAfJMFSroJEkUlwMuCamUujos3MNNqq1KWCXFiqsVFwo7kAbgKblTQEOBz2YXn1gK7r6Pyt1C9JaEkAN7jXuqpH_yXQOmuCKhp7Ioog2IEqzyIr9g6Imh7wy19e7tvWaUrd-iNfSq9UattQ1wqpDnaMhkLISmLaTR-jU1K5u-DfKnpDGJloMpUmiEndvoo" },
                    ].map((member, idx) => (
                        <div key={idx} className="flex flex-col group bg-white dark:bg-[#15202b] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
                            <div className="aspect-square w-full relative overflow-hidden bg-gray-200">
                                <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${member.img}')` }}></div>
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                                    <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75" href="#">
                                        <span className="material-symbols-outlined text-[20px]">link</span>
                                    </a>
                                    <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100" href="#">
                                        <span className="material-symbols-outlined text-[20px]">mail</span>
                                    </a>
                                </div>
                            </div>
                            <div className="p-5 text-center flex flex-col gap-1 border-t border-gray-100 dark:border-gray-800">
                                <h3 class="font-bold text-lg text-[#111418] dark:text-white">{member.name}</h3>
                                <p class="text-sm text-primary font-medium">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
