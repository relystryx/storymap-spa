import { showFormattedDate, escapeHtml } from '../utils/index';

// Presentational HTML builders shared across views. Keeping markup here lets the
// View classes focus on wiring/lifecycle instead of long template literals.

export function createLoaderTemplate(message = 'Memuat…') {
  return `
    <div class="loader" role="status">
      <span class="loader__spinner" aria-hidden="true"></span>
      <span>${escapeHtml(message)}</span>
    </div>
  `;
}

export function createStateMessageTemplate(message, { isError = false } = {}) {
  return `
    <p class="state-message${isError ? ' state-message-error' : ''}">
      ${escapeHtml(message)}
    </p>
  `;
}

export function createStoryCardTemplate(story) {
  const hasLocation =
    typeof story.lat === 'number' && typeof story.lon === 'number';

  return `
    <article class="story-card" id="story-${story.id}">
      <div class="story-card__media">
        <img
          src="${story.photoUrl}"
          alt="Foto cerita oleh ${escapeHtml(story.name)}"
          loading="lazy"
        />
      </div>
      <div class="story-card__body">
        <h3 class="story-card__title">${escapeHtml(story.name)}</h3>
        <p class="story-card__meta">🗓️ ${showFormattedDate(story.createdAt, 'id-ID')}</p>
        <p class="story-card__desc">${escapeHtml(story.description)}</p>
        ${
          hasLocation
            ? `<button type="button" class="button button-ghost story-card__locate" data-story-id="${story.id}">
                 📍 Lihat lokasi di peta
               </button>`
            : '<p class="story-card__no-location">Tanpa data lokasi</p>'
        }
      </div>
    </article>
  `;
}

export function createStoryPopupTemplate(story) {
  return `
    <strong>${escapeHtml(story.name)}</strong><br />
    ${escapeHtml(story.description)}
  `;
}
