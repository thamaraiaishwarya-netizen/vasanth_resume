/**
 * Editable Project Video Showcase data.
 *
 * Place your actual MP4 video files in:
 *   frontend/public/videos/project-1.mp4
 *   frontend/public/videos/project-2.mp4
 *   frontend/public/videos/project-3.mp4
 *
 * Place your actual thumbnail images in:
 *   frontend/public/images/project-1-thumbnail.jpg
 *   frontend/public/images/project-2-thumbnail.jpg
 *   frontend/public/images/project-3-thumbnail.jpg
 *
 * For large videos (over ~25 MB), host them externally (e.g., Cloudinary)
 * and replace videoUrl with the direct HTTPS MP4 URL.
 */

export const projectVideos = [
  {
    id: 'project-1',
    code: 'VID-01',
    title: 'Four Cylinder Engine',

    software: ['SolidWorks', 'ANSYS Workbench'],
    videoUrl: '/videos/project-1.mp4',
    thumbnailUrl: '/images/project-1-thumbnail.jpg',
  },
  {
    id: 'project-2',
    code: 'VID-02',
    title: 'Drone Modelling With Weight Calculation',

    software: ['CATIA V5', 'Mastercam'],
    videoUrl: '/videos/project-2.mp4',
    thumbnailUrl: '/images/project-2-thumbnail.jpg',
  },
  {
    id: 'project-3',
    code: 'VID-03',
    title: 'Belt Drive System in NX CAD',

    software: ['Siemens NX', 'AutoCAD'],
    videoUrl: '/videos/project-3.mp4',
    thumbnailUrl: '/images/project-3-thumbnail.jpg',
  },
];
