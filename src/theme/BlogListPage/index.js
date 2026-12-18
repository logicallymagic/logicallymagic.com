/**
 * Swizzled BlogListPage — adds infinite scroll (auto-load the next page
 * when the end of the list scrolls into view).
 *
 * The paginated pages are still generated at /blog/page/2, /blog/page/3 …
 * and the built-in paginator link remains as the no-JS fallback; once the
 * auto-loader has fetched a page it is hidden in favour of a loader / end
 * marker.
 */
import React, {useCallback, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogPostItems from '@theme/BlogPostItems';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';

function BlogListPageMetadata(props) {
  const {metadata} = props;
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {blogDescription, blogTitle, permalink} = metadata;
  const isBlogOnlyMode = permalink === '/';
  const title = isBlogOnlyMode ? siteTitle : blogTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function BlogListPageContent(props) {
  const {metadata, items, sidebar} = props;
  const history = useHistory();

  const sentinelRef = useRef(null);
  const appendedRef = useRef(null);
  const loadedHrefsRef = useRef(new Set());
  const nextPageRef = useRef(metadata.nextPage);
  const loadingRef = useRef(false);
  const observerRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [loadedAny, setLoadedAny] = useState(false);
  const [nextPage, setNextPage] = useState(metadata.nextPage);
  const [error, setError] = useState(null);

  // Reset when the route changes (e.g. navigating from /blog/page/2 back to /blog).
  useEffect(() => {
    if (appendedRef.current) {
      appendedRef.current.innerHTML = '';
    }
    loadedHrefsRef.current = new Set();
    nextPageRef.current = metadata.nextPage;
    loadingRef.current = false;
    setNextPage(metadata.nextPage);
    setLoadedAny(false);
    setLoading(false);
    setError(null);
  }, [metadata.permalink, metadata.nextPage]);

  const loadNext = useCallback(async () => {
    const href = nextPageRef.current;
    if (!href || loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(href, {headers: {Accept: 'text/html'}});
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');

      // Posts on a list page are <article> elements that are direct children of <main>.
      const articles = Array.from(doc.querySelectorAll('main > article'));
      const container = appendedRef.current;
      if (!container) return;

      // Skip anything that is already on screen (defensive against overlaps).
      const incomingHrefs = articles
        .map((a) => a.querySelector('header a[href]')?.getAttribute('href'))
        .filter(Boolean);

      let added = 0;
      articles.forEach((article, idx) => {
        const postHref = incomingHrefs[idx];
        if (postHref && loadedHrefsRef.current.has(postHref)) return;
        if (postHref) loadedHrefsRef.current.add(postHref);
        container.appendChild(document.importNode(article, true));
        added += 1;
      });

      // Follow the next page link from the fetched document.
      const nextLink = doc.querySelector('a.pagination-nav__link--next');
      const nextHref = nextLink?.getAttribute('href') || null;
      nextPageRef.current = nextHref;
      setNextPage(nextHref);
      if (added > 0) setLoadedAny(true);

      // If the new content still does not fill the viewport, the sentinel may
      // still be intersecting without a new callback — re-arm the observer.
      if (observerRef.current && sentinelRef.current) {
        observerRef.current.disconnect();
        observerRef.current.observe(sentinelRef.current);
      }
    } catch (e) {
      setError('Could not load more posts. Please try scanning the page or reload.');
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  // Observe the sentinel at the end of the list; load the next page on intersection.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !nextPage || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            loadNext();
          }
        }
      },
      {rootMargin: '400px 0px'},
    );
    observerRef.current = observer;
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (observerRef.current === observer) observerRef.current = null;
    };
  }, [loadNext, nextPage]);

  // Seed the dedupe set with the posts rendered on the current page.
  useEffect(() => {
    items.forEach((item) => {
      const href = item.content.metadata.permalink;
      if (href) loadedHrefsRef.current.add(href);
    });
  }, [items]);

  // Appended posts come from raw HTML, so their anchors are plain <a> tags.
  // Delegate clicks so internal navigation uses the client-side router
  // instead of triggering a full page reload.
  const handleAppendedClick = useCallback(
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      history.push(url.pathname + url.search + url.hash);
    },
    [history],
  );

  return (
    <BlogLayout sidebar={sidebar}>
      <BlogPostItems items={items} />
      <div ref={appendedRef} onClick={handleAppendedClick} />
      {nextPage && (
        <div
          ref={sentinelRef}
          className="lm-blog-sentinel"
          aria-hidden="true"
        />
      )}
      {loading && (
        <div className="lm-blog-loader" role="status" aria-live="polite">
          Loading more posts…
        </div>
      )}
      {error && (
        <div className="lm-blog-error" role="alert">
          {error}{' '}
          <button type="button" onClick={loadNext} className="lm-blog-retry">
            Try again
          </button>
        </div>
      )}
      {!nextPage && (
        <div className="lm-blog-end">You&apos;ve reached the end of the blog.</div>
      )}
      {/* No-JS fallback: the standard paginator link. Hidden once auto-load fetches a page. */}
      {!loadedAny && nextPage && <BlogListPaginator metadata={metadata} />}
      {loadedAny && nextPage && (
        <button
          type="button"
          className="lm-blog-load-more button button--secondary button--sm margin-top--md"
          onClick={loadNext}
          disabled={loading}
        >
          Load older posts
        </button>
      )}
    </BlogLayout>
  );
}

export default function BlogListPage(props) {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
