import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from './interfaces/course.interface';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private idCounter = 1;

  findAll(): Course[] {
    return this.courses;
  }

  findOne(id: number): Course {
    const course = this.courses.find(c => c.id === id);
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    return course;
  }

  create(dto: CreateCourseDto): Course {
    const newCourse: Course = {
      id: this.idCounter++,
      ...dto,
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  update(id: number, dto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    Object.assign(course, dto);
    return course;
  }

  remove(id: number): void {
    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) {
      throw new NotFoundException('Course not found');
    }
    this.courses.splice(index, 1);
  }
}
