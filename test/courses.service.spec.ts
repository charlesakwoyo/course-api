import { CoursesService } from '../src/courses/courses.service';

describe('CoursesService', () => {
  let service: CoursesService;

  beforeEach(() => {
    service = new CoursesService();
  });

  it('should create a course', () => {
    const course = service.create({
      title: 'Intro to HTML',
      level: 'Beginner',
      duration: '4 weeks',
    });

    expect(course.id).toBe(1);
    expect(course.title).toBe('Intro to HTML');
  });

  it('should throw NotFoundException when course does not exist', () => {
    expect(() => service.findOne(999)).toThrow();
  });
});
