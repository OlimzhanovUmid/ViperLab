import type { Resource } from '../../../shared/schema';
import { RESOURCE_TYPE_LABEL_SHORT } from '../lib/format';
import { Icon, RESOURCE_ICON } from './Icon';
import { t } from '../lib/i18n';

export function TintChip({
  tint,
  icon,
  size = 'md',
}: {
  tint: string;
  icon: Parameters<typeof Icon>[0]['name'];
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <span className={`tint tint--${tint}${size === 'md' ? '' : ` tint--${size}`}`} aria-hidden="true">
      <Icon name={icon} size={size === 'lg' ? 34 : size === 'sm' ? 19 : 23} strokeWidth={1.7} />
    </span>
  );
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="resources" aria-label={t("Материалы")}>
      {resources.map((resource) => (
        <li key={resource.url} className="resource">
          <span className="resource__icon">
            <Icon name={RESOURCE_ICON[resource.type]} size={19} />
          </span>
          <span className="resource__body">
            <a className="resource__title" href={resource.url} target="_blank" rel="noopener noreferrer">
              {resource.title}
            </a>
            <span className="resource__meta">
              <span>{t(RESOURCE_TYPE_LABEL_SHORT[resource.type])}</span>
              {resource.author ? <span>{resource.author}</span> : null}
              {resource.lang === 'en' ? <span>{t("на английском")}</span> : null}
            </span>
            {resource.note ? <span className="resource__note">{resource.note}</span> : null}
          </span>
          <Icon name="external" size={17} className="resource__go" />
        </li>
      ))}
    </ul>
  );
}
