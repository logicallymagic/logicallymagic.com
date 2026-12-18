import React from 'react';
import clsx from 'clsx';
import {blogPostContainerID} from '@docusaurus/utils-common';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import MDXContent from '@theme/MDXContent';

export default function BlogPostItemContent({children, className}) {
  const {assets, frontMatter, isBlogPostPage} = useBlogPost();
  const image = assets.image ?? frontMatter.image;

  return (
    <div
      id={isBlogPostPage ? blogPostContainerID : undefined}
      className={clsx('markdown', className)}>
      {image && (
        <div className={clsx('blog-cover', isBlogPostPage && 'blog-cover--post')}>
          <img
            className="blog-cover__image"
            src={image}
            alt={frontMatter.title || ''}
            loading={isBlogPostPage ? 'eager' : 'lazy'}
          />
        </div>
      )}
      <MDXContent>{children}</MDXContent>
    </div>
  );
}
