package AI.PaperGraderSystem.repository;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Long> {
    List<Exam> findByTeacher(User teacher);
}
