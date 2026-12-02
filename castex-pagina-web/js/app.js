/**
 * Castex Pauls Abogados — Lógica Interactiva (Vanilla JS)
 */
(function () {
  'use strict';

  const DATA = window.CASTEX_PAULS_DATA;
  if (!DATA) return;

  const {
    FIRM_CONFIG,
    PILLARS,
    PARTNERS_FOR_FUNNEL,
    MAIN_PRACTICE_AREAS,
    COMPLEMENTARY_AREAS,
    FUNNEL_TOPICS,
    MODALITIES,
    TEAM
  } = DATA;

  const ALL_TEAM_MEMBERS = [...TEAM.socios, ...TEAM.asociados, ...TEAM.paralegal];

  const state = {
    activePracticeCardId: null,
    accordionOpen: true,
    funnelTopicId: FUNNEL_TOPICS[0].id,
    funnelTopicLabel: FUNNEL_TOPICS[0].label,
    funnelExtraSpec: COMPLEMENTARY_AREAS[0].title,
    modalityId: MODALITIES[0].id,
    partnerId: FUNNEL_TOPICS[0].recommendedPartner,
    partnerManuallyChosen: false,
    clientName: '',
    clientNote: '',
    lastModalTrigger: null
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUserInput(str, maxLength) {
    return String(str || '')
      .replace(/[\u0000-\u001F\u007F-\u009F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ' ')
      .replace(/[<>]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength);
  }

  function getAreaIconSvg(iconName) {
    const icons = {
      briefcase:
        '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m12 5a16.95 16.95 0 01-8 2 16.95 16.95 0 01-8-2"/></svg>',
      shield:
        '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v5c0 5-3.5 9.2-7 10.5C8.5 20.2 5 16 5 11V6l7-3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 12l1.8 1.8 3.7-3.8"/></svg>',
      scale:
        '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18M5 21h14M4 7h16M6 7l-2.5 6a3 3 0 005 0L6 7zm12 0l-2.5 6a3 3 0 005 0L18 7z"/></svg>',
      globe:
        '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"/></svg>'
    };
    return icons[iconName] || icons.shield;
  }

  /* =========================================================================
     1. NAVBAR STICKY Y MENÚ MÓVIL
     ========================================================================= */
  function initNavbar() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    function updateScrollState() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    function setMobileMenu(open) {
      if (!toggleBtn || !mobileMenu) return;
      toggleBtn.setAttribute('aria-expanded', String(open));
      mobileMenu.classList.toggle('hidden', !open);
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', open);
        iconClose.classList.toggle('hidden', !open);
      }
    }

    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
          setMobileMenu(false);
          toggleBtn.focus();
        }
      });
    }
  }

  /* =========================================================================
     2. PILARES INSTITUCIONALES (01, 02, 03)
     ========================================================================= */
  function renderPillars() {
    const grid = document.getElementById('pillars-grid');
    if (!grid) return;

    grid.innerHTML = PILLARS.map(
      (pillar) => `
      <article class="rounded-xl bg-slate-900/75 border border-white/10 hover:border-gold/45 p-5 transition-colors">
        <div class="flex items-start gap-3.5">
          <span class="w-9 h-9 rounded-lg bg-gold/15 border border-gold/45 text-gold font-serif font-semibold flex items-center justify-center shrink-0 text-sm">
            ${escapeHtml(pillar.number)}
          </span>
          <div>
            <h2 class="font-serif font-semibold text-white text-base tracking-tight">${escapeHtml(pillar.title)}</h2>
            <p class="text-slate-300 text-xs sm:text-[13px] mt-1.5 leading-relaxed">
              ${escapeHtml(pillar.description)}
            </p>
          </div>
        </div>
      </article>
    `
    ).join('');
  }

  /* =========================================================================
     3. ÁREAS DE PRÁCTICA (4 PRINCIPALES INTERACTIVAS + BLOQUE COMPLEMENTARIO)
     ========================================================================= */
  function selectFunnelTopic(topicId, options = {}) {
    const topic = FUNNEL_TOPICS.find((t) => t.id === topicId) || FUNNEL_TOPICS[0];
    state.funnelTopicId = topic.id;
    state.funnelTopicLabel = topic.label;

    if (options.extraSpec) {
      state.funnelExtraSpec = options.extraSpec;
    }

    if (options.overridePartner) {
      state.partnerId = options.overridePartner;
      state.partnerManuallyChosen = false;
    } else if (!state.partnerManuallyChosen) {
      state.partnerId = topic.recommendedPartner;
    }

    renderFunnelControls();
    updateConsultationPreview();

    if (options.scroll) {
      const section = document.getElementById('consulta');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function renderPracticeCards() {
    const grid = document.getElementById('main-areas-grid');
    if (!grid) return;

    grid.innerHTML = MAIN_PRACTICE_AREAS.map((area) => {
      const isSelected = area.id === state.activePracticeCardId;
      return `
        <article
          class="practice-card group relative flex flex-col justify-between rounded-2xl border ${
            isSelected
              ? 'is-selected bg-white border-gold'
              : 'bg-white border-slate-200 hover:border-gold/60'
          } p-6 sm:p-7 shadow-sm cursor-pointer"
          data-area-card="${escapeHtml(area.id)}"
          tabindex="0"
          role="button"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <div>
            <div class="flex items-center justify-between gap-3 mb-5">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                isSelected
                  ? 'bg-navy text-gold'
                  : 'bg-slate-100 text-navy group-hover:bg-navy group-hover:text-gold'
              }">
                ${getAreaIconSvg(area.icon)}
              </div>
              <span class="text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${
                isSelected
                  ? 'bg-amber-50 text-bronze border border-amber-200'
                  : 'bg-slate-100 text-slate-600'
              }">
                ${escapeHtml(area.shortTag)}
              </span>
            </div>

            <h3 class="font-serif text-xl sm:text-2xl font-semibold text-navy mb-2.5 leading-snug">
              ${escapeHtml(area.title)}
            </h3>
            <p class="text-slate-700 text-sm leading-relaxed">
              ${escapeHtml(area.summary)}
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold">
            <span class="${isSelected ? 'text-bronze' : 'text-navy group-hover:text-bronze'} transition-colors">
              ${isSelected ? 'Materia pre-seleccionada' : 'Ver alcances y consultar'}
            </span>
            <svg class="w-4 h-4 text-bronze transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-area-card]').forEach((card) => {
      const selectArea = () => {
        const areaId = card.getAttribute('data-area-card');
        if (!areaId) return;
        const area = MAIN_PRACTICE_AREAS.find((a) => a.id === areaId);
        const opening = state.activePracticeCardId !== areaId;
        state.activePracticeCardId = opening ? areaId : null;

        if (opening && area) {
          selectFunnelTopic(area.funnelTopicId, {
            overridePartner: state.partnerManuallyChosen ? undefined : area.recommendedPartner
          });
        }

        renderPracticeCards();
        renderActiveAreaDetail();
      };

      card.addEventListener('click', selectArea);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectArea();
        }
      });
    });
  }

  function renderActiveAreaDetail() {
    const detailContainer = document.getElementById('active-area-detail');
    if (!detailContainer) return;

    const area = MAIN_PRACTICE_AREAS.find((a) => a.id === state.activePracticeCardId);
    if (!area) {
      detailContainer.innerHTML = '';
      detailContainer.classList.add('hidden');
      return;
    }

    detailContainer.classList.remove('hidden');
    const partner =
      PARTNERS_FOR_FUNNEL.find((p) => p.id === area.recommendedPartner) || PARTNERS_FOR_FUNNEL[0];

    detailContainer.innerHTML = `
      <div class="rounded-2xl bg-navy text-white p-6 sm:p-8 lg:p-10 border border-gold/30 shadow-xl relative">
        <button
          type="button"
          id="close-area-detail"
          aria-label="Cerrar detalle de ${escapeHtml(area.title)}"
          class="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-lg border border-white/15 hover:border-gold/60 text-slate-300 hover:text-gold flex items-center justify-center transition-colors"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 pr-8 sm:pr-0">
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold mb-3">
              <span class="w-2 h-2 rounded-full bg-gold"></span>
              Práctica Especializada · ${escapeHtml(area.shortTag)}
            </div>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
              ${escapeHtml(area.title)}
            </h3>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              ${escapeHtml(area.approach)}
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-prefill-area="${escapeHtml(area.id)}"
                class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-bright text-navy font-semibold text-sm transition-colors shadow-lg shadow-black/25"
              >
                <span>Consultar por ${escapeHtml(area.title)}</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </button>
              <span class="text-xs text-slate-400">
                Socio referente sugerido: <strong class="text-slate-200">${escapeHtml(partner.fullName)}</strong>
              </span>
            </div>
          </div>

          <div class="lg:col-span-5 bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gold mb-4">
              Alcances e Intervención Técnica
            </h4>
            <ul class="space-y-3">
              ${area.cases
                .map(
                  (item) => `
                <li class="flex items-start gap-3 text-sm text-slate-200">
                  <svg class="w-4 h-4 text-gold shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>${escapeHtml(item)}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById('close-area-detail');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        state.activePracticeCardId = null;
        renderPracticeCards();
        renderActiveAreaDetail();
      });
    }

    const prefillBtn = detailContainer.querySelector('[data-prefill-area]');
    if (prefillBtn) {
      prefillBtn.addEventListener('click', () => {
        selectFunnelTopic(area.funnelTopicId, {
          overridePartner: area.recommendedPartner,
          scroll: true
        });
      });
    }
  }

  function initComplementaryAreas() {
    const toggleBtn = document.getElementById('accordion-toggle-btn');
    const panel = document.getElementById('accordion-specialties-panel');
    const listContainer = document.getElementById('complementary-areas-grid');
    const chevron = document.getElementById('accordion-chevron');

    if (listContainer) {
      listContainer.innerHTML = COMPLEMENTARY_AREAS.map((spec, idx) => {
        const partner =
          PARTNERS_FOR_FUNNEL.find((p) => p.id === spec.recommendedPartner) || PARTNERS_FOR_FUNNEL[0];
        return `
          <div class="group rounded-xl border border-slate-200 bg-white p-5 hover:border-gold/70 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-[11px] font-bold tracking-widest text-bronze uppercase">
                  ${String(idx + 1).padStart(2, '0')}
                </span>
                <span class="text-[11px] text-slate-500 font-medium">
                  ${escapeHtml(partner.shortName)}
                </span>
              </div>
              <h4 class="font-serif text-lg font-semibold text-navy mb-1.5 leading-snug">
                ${escapeHtml(spec.title)}
              </h4>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                ${escapeHtml(spec.description)}
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100">
              <button
                type="button"
                data-prefill-extra="${escapeHtml(spec.id)}"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-bronze transition-colors"
              >
                <span>Pre-seleccionar en consulta</span>
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        `;
      }).join('');

      listContainer.querySelectorAll('[data-prefill-extra]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const extraId = btn.getAttribute('data-prefill-extra');
          const spec = COMPLEMENTARY_AREAS.find((s) => s.id === extraId);
          if (!spec) return;
          selectFunnelTopic(spec.funnelTopicId, {
            extraSpec: spec.title,
            overridePartner: spec.recommendedPartner,
            scroll: true
          });
        });
      });
    }

    if (toggleBtn && panel) {
      const syncAccordion = () => {
        toggleBtn.setAttribute('aria-expanded', String(state.accordionOpen));
        panel.classList.toggle('is-open', state.accordionOpen);
        if (chevron) {
          chevron.classList.toggle('rotate-180', state.accordionOpen);
        }
      };

      syncAccordion();

      toggleBtn.addEventListener('click', () => {
        state.accordionOpen = !state.accordionOpen;
        syncAccordion();
      });
    }
  }

  /* =========================================================================
     4. PRE-CLASIFICADOR DE CONSULTAS CONFIDENCIALES
     ========================================================================= */
  function getRecommendedPartnerForCurrentTopic() {
    if (state.funnelTopicId === 'ciberdelitos-otro') {
      const matchingComp = COMPLEMENTARY_AREAS.find((c) => c.title === state.funnelExtraSpec);
      if (matchingComp) return matchingComp.recommendedPartner;
    }
    const topic = FUNNEL_TOPICS.find((t) => t.id === state.funnelTopicId);
    return topic ? topic.recommendedPartner : PARTNERS_FOR_FUNNEL[0].id;
  }

  function renderFunnelControls() {
    const mainTopicsWrap = document.getElementById('funnel-main-topics');
    const extraSelectWrap = document.getElementById('funnel-extra-select-wrap');
    const extraSelect = document.getElementById('funnel-extra-select');
    const modalitiesWrap = document.getElementById('funnel-modalities');
    const partnersWrap = document.getElementById('funnel-partners');

    if (mainTopicsWrap) {
      mainTopicsWrap.innerHTML = FUNNEL_TOPICS.map((topic, index) => {
        const active = state.funnelTopicId === topic.id;
        const spanFull = index === FUNNEL_TOPICS.length - 1 ? 'sm:col-span-2' : '';
        return `
          <button
            type="button"
            data-funnel-topic="${escapeHtml(topic.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
            class="${spanFull} text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all ${
              active
                ? 'bg-gold/15 border-gold text-white shadow-sm'
                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
            }"
          >
            <span class="block font-semibold ${active ? 'text-gold' : 'text-white'}">${escapeHtml(topic.label)}</span>
            <span class="block text-[11px] text-slate-400 mt-0.5">${escapeHtml(topic.subtitle)}</span>
          </button>
        `;
      }).join('');

      mainTopicsWrap.querySelectorAll('[data-funnel-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-funnel-topic');
          const found = FUNNEL_TOPICS.find((t) => t.id === id);
          if (!found) return;
          state.funnelTopicId = found.id;
          state.funnelTopicLabel = found.label;
          if (!state.partnerManuallyChosen) {
            state.partnerId = found.recommendedPartner;
          }
          renderFunnelControls();
          updateConsultationPreview();
        });
      });
    }

    if (extraSelectWrap && extraSelect) {
      const showExtra = state.funnelTopicId === 'ciberdelitos-otro';
      extraSelectWrap.classList.toggle('hidden', !showExtra);
      if (extraSelect.options.length === 0) {
        const options = [...COMPLEMENTARY_AREAS.map((c) => c.title), 'Otro asunto penal / derivación profesional'];
        extraSelect.innerHTML = options
          .map((title) => `<option value="${escapeHtml(title)}">${escapeHtml(title)}</option>`)
          .join('');
      }
      if (showExtra) {
        extraSelect.value = state.funnelExtraSpec;
      }
    }

    if (modalitiesWrap) {
      modalitiesWrap.innerHTML = MODALITIES.map((mod) => {
        const active = state.modalityId === mod.id;
        return `
          <button
            type="button"
            data-funnel-modality="${escapeHtml(mod.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
            class="text-left p-4 rounded-xl border transition-all ${
              active
                ? 'bg-gold/15 border-gold text-white shadow-sm'
                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/30'
            }"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-sm ${active ? 'text-gold' : 'text-white'}">${escapeHtml(mod.title)}</span>
              <span class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                active ? 'border-gold bg-gold' : 'border-slate-500'
              }">
                ${active ? '<span class="w-1.5 h-1.5 rounded-full bg-navy"></span>' : ''}
              </span>
            </div>
            <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">${escapeHtml(mod.subtitle)}</p>
          </button>
        `;
      }).join('');

      modalitiesWrap.querySelectorAll('[data-funnel-modality]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const modId = btn.getAttribute('data-funnel-modality');
          if (!modId) return;
          state.modalityId = modId;
          renderFunnelControls();
          updateConsultationPreview();
        });
      });
    }

    if (partnersWrap) {
      const suggestedPartnerId = getRecommendedPartnerForCurrentTopic();
      partnersWrap.innerHTML = PARTNERS_FOR_FUNNEL.map((partner) => {
        const active = state.partnerId === partner.id;
        const isSuggested = suggestedPartnerId === partner.id;
        return `
          <button
            type="button"
            data-funnel-partner="${escapeHtml(partner.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
            class="text-left p-4 rounded-xl border transition-all ${
              active
                ? 'bg-gold/15 border-gold text-white shadow-sm'
                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/30'
            }"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                <span class="font-semibold text-sm ${active ? 'text-gold' : 'text-white'}">${escapeHtml(partner.shortName)}</span>
                ${
                  isSuggested
                    ? '<span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold/20 text-gold border border-gold/40 shrink-0">Sugerido</span>'
                    : ''
                }
              </div>
              <span class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                active ? 'border-gold bg-gold' : 'border-slate-500'
              }">
                ${active ? '<span class="w-1.5 h-1.5 rounded-full bg-navy"></span>' : ''}
              </span>
            </div>
            <p class="text-[11px] text-slate-300 mt-1">${escapeHtml(partner.role)}</p>
          </button>
        `;
      }).join('');

      partnersWrap.querySelectorAll('[data-funnel-partner]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const partnerId = btn.getAttribute('data-funnel-partner');
          if (!partnerId) return;
          state.partnerId = partnerId;
          state.partnerManuallyChosen = true;
          renderFunnelControls();
          updateConsultationPreview();
        });
      });
    }
  }

  function buildConfidentialMessage() {
    const partner =
      PARTNERS_FOR_FUNNEL.find((p) => p.id === state.partnerId) || PARTNERS_FOR_FUNNEL[0];
    const modality = MODALITIES.find((m) => m.id === state.modalityId) || MODALITIES[0];
    const safeName = sanitizeUserInput(state.clientName, 90);
    const safeNote = sanitizeUserInput(state.clientNote, 360);

    const matterText =
      state.funnelTopicId === 'ciberdelitos-otro' && state.funnelExtraSpec
        ? `${state.funnelTopicLabel} — ${state.funnelExtraSpec}`
        : state.funnelTopicLabel;

    const lines = [
      `Estimado/a ${partner.shortName}, me comunico de manera reservada a través del sitio institucional de ${FIRM_CONFIG.name}.`,
      '',
      `• Materia de consulta: ${matterText}`,
      `• Modalidad / Urgencia: ${modality.messageLabel}`,
      `• Socio destinatario: ${partner.fullName}`
    ];

    if (safeName) {
      lines.push(`• Nombre / Empresa o Estudio derivante: ${safeName}`);
    }
    if (safeNote) {
      lines.push(`• Referencia reservada: ${safeNote}`);
    }

    lines.push(
      '',
      'Solicito coordinar una instancia de análisis confidencial. Muchas gracias.'
    );
    return lines.join('\n');
  }

  function updateConsultationPreview() {
    const partner =
      PARTNERS_FOR_FUNNEL.find((p) => p.id === state.partnerId) || PARTNERS_FOR_FUNNEL[0];
    const previewEl = document.getElementById('whatsapp-message-preview');
    const recipientNameEl = document.getElementById('whatsapp-recipient-name');
    const recipientRoleEl = document.getElementById('whatsapp-recipient-role');
    const recipientPhotoEl = document.getElementById('whatsapp-recipient-photo');
    const whatsappLink = document.getElementById('whatsapp-submit-link');
    const emailLink = document.getElementById('email-submit-link');

    const message = buildConfidentialMessage();
    const safePhone = String(FIRM_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = `https://wa.me/${safePhone}?text=${encodeURIComponent(message)}`;

    const emailSubject = `Consulta Reservada — ${state.funnelTopicLabel} (${partner.shortName})`;
    const mailtoUrl = `mailto:${FIRM_CONFIG.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(message)}`;

    if (previewEl) previewEl.textContent = message;
    if (recipientNameEl) recipientNameEl.textContent = partner.fullName;
    if (recipientRoleEl) recipientRoleEl.textContent = partner.role;
    if (recipientPhotoEl && partner.photo) {
      recipientPhotoEl.src = partner.photo;
      recipientPhotoEl.alt = partner.fullName;
    }
    if (whatsappLink) {
      whatsappLink.href = waUrl;
      whatsappLink.setAttribute('aria-label', `Enviar consulta confidencial por WhatsApp dirigida a ${partner.fullName}`);
    }
    if (emailLink) {
      emailLink.href = mailtoUrl;
      emailLink.setAttribute('aria-label', `Enviar consulta confidencial por correo a ${FIRM_CONFIG.email}`);
    }
  }

  function initConsultationFunnel() {
    const extraSelect = document.getElementById('funnel-extra-select');
    const nameInput = document.getElementById('funnel-client-name');
    const noteInput = document.getElementById('funnel-client-note');
    const copyBtn = document.getElementById('whatsapp-copy-btn');

    renderFunnelControls();
    updateConsultationPreview();

    if (extraSelect) {
      extraSelect.addEventListener('change', () => {
        state.funnelExtraSpec = extraSelect.value;
        const matched = COMPLEMENTARY_AREAS.find((c) => c.title === extraSelect.value);
        if (matched && !state.partnerManuallyChosen) {
          state.partnerId = matched.recommendedPartner;
          renderFunnelControls();
        }
        updateConsultationPreview();
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        state.clientName = nameInput.value;
        updateConsultationPreview();
      });
    }

    if (noteInput) {
      noteInput.addEventListener('input', () => {
        state.clientNote = noteInput.value;
        updateConsultationPreview();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const message = buildConfidentialMessage();
        const labelEl = copyBtn.querySelector('span');
        try {
          await navigator.clipboard.writeText(message);
          if (labelEl) {
            const original = labelEl.textContent;
            labelEl.textContent = 'Texto copiado al portapapeles';
            setTimeout(() => {
              labelEl.textContent = original;
            }, 2200);
          }
        } catch {
          // Fallback si el navegador bloquea el portapapeles
        }
      });
    }
  }

  /* =========================================================================
     5. EQUIPO PROFESIONAL COMPLETO (SOCIOS, ASOCIADOS, PARALEGAL + MODAL BIO)
     ========================================================================= */
  function createMemberCard(member, isPartner) {
    const tagsHtml = member.tags
      .map(
        (tag) => `
        <span class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80">
          ${escapeHtml(tag)}
        </span>`
      )
      .join('');

    return `
      <article class="group rounded-2xl bg-white border ${
        isPartner ? 'border-slate-200 shadow-sm hover:shadow-xl' : 'border-slate-200/90 shadow-sm hover:shadow-md'
      } overflow-hidden transition-all flex flex-col justify-between">
        <div>
          <!-- Retrato real del profesional con encuadre superior centrado -->
          <div class="bg-navy p-4 pb-0">
            <div class="relative aspect-square w-full rounded-t-xl overflow-hidden border border-b-0 border-gold/45 bg-navy-light">
              <img
                src="${escapeHtml(member.photo)}"
                alt="${escapeHtml(member.photoAlt || `${member.name} — ${member.role}`)}"
                loading="lazy"
                class="team-portrait w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy via-navy/55 to-transparent pointer-events-none" aria-hidden="true"></div>
            </div>
          </div>

          <div class="bg-navy px-6 py-4 border-b border-gold/25">
            <span class="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-1">
              ${escapeHtml(member.role)}
            </span>
            <h4 class="font-serif text-xl font-semibold text-white leading-snug">
              ${escapeHtml(member.name)}
            </h4>
          </div>

          <div class="p-6">
            <p class="text-slate-700 text-sm leading-relaxed mb-4">
              ${escapeHtml(member.summary)}
            </p>
            <div class="flex flex-wrap gap-1.5">
              ${tagsHtml}
            </div>
          </div>
        </div>

        <div class="px-6 pb-6 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            data-open-bio="${escapeHtml(member.id)}"
            class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-bronze transition-colors"
          >
            <span>Ver perfil académico y trayectoria</span>
            <svg class="w-4 h-4 text-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
          ${
            isPartner
              ? `<button
                  type="button"
                  data-select-partner="${escapeHtml(member.id)}"
                  class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-navy/5 hover:bg-navy hover:text-gold text-navy transition-colors"
                >
                  Consultar
                </button>`
              : ''
          }
        </div>
      </article>
    `;
  }

  function renderTeam() {
    const sociosGrid = document.getElementById('team-socios-grid');
    const asociadosGrid = document.getElementById('team-asociados-grid');
    const paralegalGrid = document.getElementById('team-paralegal-grid');

    if (sociosGrid) {
      sociosGrid.innerHTML = TEAM.socios.map((m) => createMemberCard(m, true)).join('');
    }

    if (asociadosGrid) {
      asociadosGrid.innerHTML = TEAM.asociados.map((m) => createMemberCard(m, false)).join('');
    }

    if (paralegalGrid) {
      paralegalGrid.innerHTML = TEAM.paralegal
        .map(
          (member) => `
          <article class="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-start sm:items-center gap-5">
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-navy border-2 border-gold/70 shrink-0 shadow-md">
                <img
                  src="${escapeHtml(member.photo)}"
                  alt="${escapeHtml(member.photoAlt || `${member.name} — ${member.role}`)}"
                  loading="lazy"
                  class="team-portrait w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <h4 class="font-serif text-xl sm:text-2xl font-semibold text-navy">${escapeHtml(member.name)}</h4>
                  <span class="text-[11px] font-bold uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-amber-50 text-bronze border border-amber-200">
                    ${escapeHtml(member.role)}
                  </span>
                </div>
                <p class="text-slate-700 text-sm leading-relaxed max-w-3xl">
                  ${escapeHtml(member.summary)}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-open-bio="${escapeHtml(member.id)}"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-navy text-navy text-xs sm:text-sm font-semibold transition-colors shrink-0 self-start md:self-center"
            >
              <span>Ver perfil académico y trayectoria</span>
              <svg class="w-4 h-4 text-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </article>
        `
        )
        .join('');
    }

    document.querySelectorAll('[data-open-bio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-bio');
        if (id) openTeamModal(id, btn);
      });
    });

    document.querySelectorAll('[data-select-partner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const partnerId = btn.getAttribute('data-select-partner');
        if (!partnerId) return;
        state.partnerId = partnerId;
        state.partnerManuallyChosen = true;
        renderFunnelControls();
        updateConsultationPreview();
        const section = document.getElementById('consulta');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function openTeamModal(memberId, triggerEl) {
    const member = ALL_TEAM_MEMBERS.find((m) => m.id === memberId);
    const modal = document.getElementById('team-bio-modal');
    const photoEl = document.getElementById('modal-member-photo');
    const roleEl = document.getElementById('modal-member-role');
    const nameEl = document.getElementById('modal-member-name');
    const bioEl = document.getElementById('modal-member-bio');
    const tagsEl = document.getElementById('modal-member-tags');
    const consultBtn = document.getElementById('modal-consult-btn');
    const closeBtn = document.getElementById('modal-close-btn');

    if (!member || !modal) return;

    state.lastModalTrigger = triggerEl || document.activeElement;

    if (photoEl && member.photo) {
      photoEl.src = member.photo;
      photoEl.alt = member.photoAlt || member.name;
    }
    if (roleEl) roleEl.textContent = member.role;
    if (nameEl) nameEl.textContent = member.name;
    if (bioEl) bioEl.textContent = member.bio;
    if (tagsEl) {
      tagsEl.innerHTML = member.tags
        .map(
          (t) =>
            `<span class="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">${escapeHtml(
              t
            )}</span>`
        )
        .join('');
    }

    const isPartner = PARTNERS_FOR_FUNNEL.some((p) => p.id === member.id);
    if (consultBtn) {
      consultBtn.classList.toggle('hidden', !isPartner);
      consultBtn.setAttribute('data-modal-partner', member.id);
      const spanEl = consultBtn.querySelector('span');
      if (spanEl) spanEl.textContent = `Iniciar consulta con ${member.name}`;
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) closeBtn.focus();
  }

  function closeTeamModal() {
    const modal = document.getElementById('team-bio-modal');
    if (!modal || modal.classList.contains('hidden')) return;

    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === 'function') {
      state.lastModalTrigger.focus();
    }
  }

  function initTeamModal() {
    const modal = document.getElementById('team-bio-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const dismissBtn = document.getElementById('modal-dismiss-btn');
    const backdrop = document.getElementById('modal-backdrop');
    const consultBtn = document.getElementById('modal-consult-btn');

    if (closeBtn) closeBtn.addEventListener('click', closeTeamModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeTeamModal);
    if (backdrop) backdrop.addEventListener('click', closeTeamModal);

    if (consultBtn) {
      consultBtn.addEventListener('click', () => {
        const partnerId = consultBtn.getAttribute('data-modal-partner');
        closeTeamModal();
        if (partnerId) {
          state.partnerId = partnerId;
          state.partnerManuallyChosen = true;
          renderFunnelControls();
          updateConsultationPreview();
        }
        const section = document.getElementById('consulta');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeTeamModal();
      }
    });
  }

  /* =========================================================================
     6. CARRUSEL SUTIL DE OFICINAS EN HERO + INICIALIZACIÓN GENERAL
     ========================================================================= */
  function initHeroOfficeSlider() {
    const slides = document.querySelectorAll('#hero-office-slides .hero-slide');
    if (slides.length <= 1) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('opacity-90');
      slides[current].classList.add('opacity-0');
      current = (current + 1) % slides.length;
      slides[current].classList.remove('opacity-0');
      slides[current].classList.add('opacity-90');
    }, 6000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHeroOfficeSlider();
    renderPillars();
    renderPracticeCards();
    renderActiveAreaDetail();
    initComplementaryAreas();
    initConsultationFunnel();
    renderTeam();
    initTeamModal();

    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
