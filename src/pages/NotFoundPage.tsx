import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface NotFoundPageProps {
  title?: string;
}

export function NotFoundPage({ title = 'Page not found' }: NotFoundPageProps) {
  useDocumentMeta(`${title} — Appwedo`);

  return (
    <PageHero
      title={title}
      description="That address does not exist, or it has moved. Try the home page or send us a note."
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: '404' }]}
      photo="network-api"
      actions={
        <>
          <Link className="btn btn-primary" to="/">
            Back to home
            <ArrowRightIcon size={17} />
          </Link>
          <Link className="btn btn-outline" to="/contact">
            Contact us
          </Link>
        </>
      }
    />
  );
}
