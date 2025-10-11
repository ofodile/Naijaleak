import Link from 'next/link';
import client from '../contentfulClient';
import Adcomponent1 from '../components/Adcomponent1';
import Adcomponent2 from '../components/Adcomponent2';
import Adcomponent3 from '../components/Adcomponent3';
import Adcomponent4 from '../components/Adcomponent4';
import NotFound from '../components/not-found';
import AdNative from '../components/AdNative';
import '../css/Video.css';

// Dynamically generate metadata based on the slug
export async function generateMetadata({ params }) {
  const resolvedParams = await params; 
  const { slug } = resolvedParams;

  // Fetch the video entry by slug
  const singleVideo = await client.getEntries({
    content_type: 'exclusivefab',
    'fields.slug': slug,
    limit: 1,
  });

  const videoData = singleVideo.items.length > 0 ? singleVideo.items[0].fields : null;
  const videoTitle = videoData?.title || 'Default Title';

  return {
    title: videoTitle,
    description: videoTitle,
    keywords: videoTitle,
  };
}

export default async function Video({ params }) {
  const resolvedParams = await params; 
  const { slug } = resolvedParams;

  // Fetch the video entry by slug
  const singleVideo = await client.getEntries({
    content_type: 'exclusivefab',
    'fields.slug': slug,
    limit: 1,
  });

  const videoData = singleVideo.items.length > 0 ? singleVideo.items[0].fields : null;

  if (!videoData) {
    return <NotFound />;
  }

  // Fetch related posts with the same tag
  const Related = await client.getEntries({
    content_type: 'exclusivefab',
    'fields.tag': videoData.tag || '',
    limit: 6,
  });
  const relatedData = Related.items;

  return (
    <>
      <div className="ad1">
        <Adcomponent1 />
      </div>
      <div className="ad2">
        <Adcomponent2 />
      </div>
      <div className="video-container">
        <div className="secton-1">
          {videoData?.video?.fields?.file?.url ? (
            <video className="video" controls src={`https:${videoData.video.fields.file.url}`} />
          ) : videoData?.photo?.length > 0 ? (
            <div className="photo-gallery">
              {videoData.photo.map((image, index) => (
                <img
                  key={index}
                  src={`https:${image.fields.file.url}`}
                  alt={image.fields.title || `photo-${index + 1}`}
                  className="fallback-photo"
                />
              ))}
            </div>
          ) : (
            <p>Video not available and no photo provided.</p>
          )}

          <h1 className="video-title">{videoData?.title || 'No title available'}</h1> 
          
          <a href="https://selar.com/seductscript">
            <div className="ad3">
              <img src="adpic.png" />
            </div>
          </a>
          
            <div className="ad3">
              <div data-banner-id="1451221"></div>
            </div>

          <h2 className="related-h2">Related Posts</h2>
          <div className="related-container">
            {relatedData.map((item) => (
              <Link href={`/${item.fields.slug}`} key={item.sys.id} className="related-item">
                <img 
                  src={`https:${item.fields.image?.fields?.file?.url || ''}`}
                  alt={item.fields.title}
                  className="related-thumbnail"
                />
                <h3 className="related-title">{item.fields.title}</h3>
              </Link>
            ))}
          </div>
          <div className="ad4">
            <Adcomponent4 />
          </div>
        </div>
        <div className="secton-2">
          <div className="AdNative">
            <AdNative />
          </div>
        </div>
      </div>
    </>
  );
}
